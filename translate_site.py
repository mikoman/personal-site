#!/usr/bin/env python3
"""
translate_site.py (auto‑scan edition)

Translate every Markdown file in a directory tree into one or more target
languages using the OpenAI API. Designed for Hugo/Jekyll docs but will work on
any repo.

Highlights
───────────
• Automatic directory walk – no need to specify individual files.
• Skips already‑translated files (e.g. `page.el.md`).
• Front‑matter safety via *python‑frontmatter* (optional).
• Threaded concurrency + exponential‑back‑off retry (tenacity).
• SHA‑256 cache so unchanged files don’t cost tokens.
• Clean CLI: `python translate_site.py --langs el,fr -v`.

Dependencies
────────────
```bash
pip install openai tenacity python-frontmatter
```

Example
───────
```bash
python translate_site.py \
  --root docs \
  --langs el,ro,fr \
  --model gpt-4o \
  --workers 8 \
  -v
```
"""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import logging
import os
import sys
from pathlib import Path
from typing import Dict, Iterator, List, Set

import openai

# Optional extras -------------------------------------------------------------
try:
    import frontmatter  # type: ignore
except ModuleNotFoundError:  # pragma: no cover
    frontmatter = None  # type: ignore

try:
    from tenacity import (
        retry,
        retry_if_exception_type,
        stop_after_attempt,
        wait_random_exponential,
    )
except ModuleNotFoundError:  # pragma: no cover
    retry = None  # type: ignore

# ---------------------------------------------------------------------------
# Defaults & constants
# ---------------------------------------------------------------------------

DEFAULT_LANGUAGES = ["el", "ro"]
DEFAULT_MODEL = os.getenv("TRANSLATION_MODEL", "gpt-4o-mini")
DEFAULT_MAX_WORKERS = 4
CACHE_FILENAME = ".translation_cache.json"
SKIP_DIRS: Set[str] = {".git", "node_modules", "public", ".venv", ".idea", ".github"}
DEFAULT_PATTERN = "content/blog/**/*.md"

LANGUAGE_MAP: dict[str, str] = {
    "el": "Greek",
    "ro": "Romanian",
    "es": "Spanish",
    "fr": "French",
    "de": "German",
    "pl": "Polish",
}

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Helper utilities
# ---------------------------------------------------------------------------

def sha256(text: str) -> str:
    """Return SHA‑256 hex digest of *text*."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def load_cache(path: Path) -> Dict[str, str]:
    if path.is_file():
        try:
            return json.loads(path.read_text("utf-8"))
        except Exception as exc:  # pragma: no cover
            logger.warning("Failed to read cache %s: %s", path, exc)
    return {}


def save_cache(path: Path, data: Dict[str, str]) -> None:
    try:
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2), "utf-8")
    except Exception as exc:  # pragma: no cover
        logger.warning("Failed to write cache %s: %s", path, exc)

# ---------------------------------------------------------------------------
# OpenAI client & retry wrapper
# ---------------------------------------------------------------------------

def init_openai() -> openai.OpenAI:
    try:
        return openai.OpenAI()
    except openai.OpenAIError as exc:  # pragma: no cover
        logger.error("OPENAI_API_KEY not set or invalid. Details: %s", exc)
        sys.exit(1)


def _wrap_retry(func):
    if retry is None:  # pragma: no cover
        return func

    return retry(
        retry=retry_if_exception_type(
            (
                openai.RateLimitError,
                openai.APIError,
                openai.InternalServerError,
                openai.Timeout,
            )
        ),
        wait=wait_random_exponential(multiplier=1, max=60),
        stop=stop_after_attempt(6),
        reraise=True,
    )(func)


@_wrap_retry
def translate_text(
    client: openai.OpenAI,
    content: str,
    target_code: str,
    model: str,
    temperature: float = 0.2,
) -> str:
    """Send chat‑completion and return translated Markdown."""

    target_name = LANGUAGE_MAP.get(target_code, target_code)

    system_prompt = r"""
You are an expert translator specializing in technical website content written in Markdown.
Translate the given Markdown text accurately.

Rules:
1. Preserve all Markdown formatting, including YAML front matter (`---`), code blocks (```), inline code (`code`), links, and headers.
2. Translate prose naturally and fluently into the target language.
3. Rephrase idioms or cultural references when necessary so native speakers grasp the intent.
4. Do NOT translate technical terms, API names, programming language names, framework names, OS names, or proper nouns that are universally understood in English (e.g. Python, JavaScript, Docker, Git, API, React, Linux, URL, JSON).
5. Output ONLY the translated Markdown content. Do NOT add commentary or explanations.
"""

    user_prompt = f"Translate the following Markdown content into {target_name}:\n\n{content}"

    resp = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        temperature=temperature,
    )
    return resp.choices[0].message.content.strip()

# ---------------------------------------------------------------------------
# Core translation logic
# ---------------------------------------------------------------------------

def translate_one_file(
    client: openai.OpenAI,
    source_path: Path,
    lang_code: str,
    model: str,
    force: bool,
    cache: Dict[str, str],
    cache_dirty: Dict[str, bool],
) -> None:
    """Translate a single Markdown file into *lang_code*."""

    target_path = source_path.with_name(f"{source_path.stem}.{lang_code}{source_path.suffix}")
    logger.info("[%s] %s → %s", lang_code, source_path, target_path)

    if target_path.exists() and not force:
        logger.debug("  Exists; skipping (use --force to overwrite)")
        return

    try:
        original = source_path.read_text("utf-8")
    except Exception as exc:  # pragma: no cover
        logger.error("  Failed to read %s: %s", source_path, exc)
        return

    cache_key = sha256(original + lang_code)
    if not force and cache_key in cache:
        logger.debug("  Cache hit → writing cached translation")
        target_path.write_text(cache[cache_key], "utf-8")
        return

    # --- Extract YAML front matter -----------------------------------------
    has_meta = False
    body = original
    meta = None
    if frontmatter is not None:
        try:
            post = frontmatter.loads(original)
            has_meta = bool(post.metadata)
            if has_meta:
                meta = post.metadata
                body = post.content
        except Exception:  # pragma: no cover
            has_meta = False
            body = original

    # --- Translate ----------------------------------------------------------
    translated_body = translate_text(client, body, lang_code, model)

    # --- Re‑assemble YAML + body -------------------------------------------
    if has_meta and meta is not None and frontmatter is not None:
        try:
            rebuilt = frontmatter.Post(translated_body, **meta)
            final_content = frontmatter.dumps(rebuilt)
        except Exception as exc:  # pragma: no cover
            logger.error("  Failed to rebuild front matter for %s: %s", source_path, exc)
            final_content = translated_body
    else:
        final_content = translated_body

    # --- Write & cache ------------------------------------------------------
    target_path.write_text(final_content, "utf-8")
    cache[cache_key] = final_content
    cache_dirty["dirty"] = True
    logger.debug("  Wrote %s", target_path)

# ---------------------------------------------------------------------------
# Directory walking helpers
# ---------------------------------------------------------------------------

def is_translation_file(path: Path, lang_codes: List[str]) -> bool:
    """True if *path* already includes language code before .md."""
    if path.suffix != ".md":
        return False
    parts = path.name.split(".")
    return len(parts) >= 3 and parts[-2] in lang_codes


def walk_source_files(root: Path, pattern: str, lang_codes: List[str]) -> Iterator[Path]:
    for p in root.rglob(pattern):
        if any(skip in p.parts for skip in SKIP_DIRS):
            continue
        if is_translation_file(p, lang_codes):
            continue
        yield p

# ---------------------------------------------------------------------------
# CLI / entry point
# ---------------------------------------------------------------------------

def main(argv: List[str] | None = None) -> None:
    ap = argparse.ArgumentParser(
        description="Translate Markdown files using OpenAI.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    ap.add_argument("--root", default=".", help="Project root directory")
    ap.add_argument("--langs", default=",".join(DEFAULT_LANGUAGES), help="Comma-separated target language codes")
    ap.add_argument("--pattern", default=DEFAULT_PATTERN, help="Glob pattern for source files")
    ap.add_argument("--model", default=DEFAULT_MODEL, help="OpenAI model")
    ap.add_argument("--workers", type=int, default=DEFAULT_MAX_WORKERS, help="Concurrent workers")
    ap.add_argument("--force", action="store_true", help="Overwrite existing translations")
    ap.add_argument("-v", "--verbose", action="count", default=0, help="Increase verbosity (-v or -vv)")
    ap.add_argument("--cache", default=CACHE_FILENAME, help="Path to translation cache JSON")
    ns = ap.parse_args(argv)

    # ── Logging level ──────────────────────────────────────────────────────
    level = logging.WARNING
    if ns.verbose == 1:
        level = logging.INFO
    elif ns.verbose >= 2:
        level = logging.DEBUG

    logging.basicConfig(
        level=level,
        format="%(levelname).1s %(asctime)s | %(message)s",
        datefmt="%H:%M:%S",
    )

    root = Path(ns.root).resolve()
    lang_codes = [c.strip() for c in ns.langs.split(",") if c.strip()]
    if not lang_codes:
        logger.error("No languages specified with --langs")
        sys.exit(2)

    logger.info("Root: %s", root)
    logger.info("Languages: %s", ", ".join(lang_codes))
    logger.info("Pattern: %s", ns.pattern)

    client = init_openai()

    cache_path = Path(ns.cache)
    cache = load_cache(cache_path)
    cache_dirty = {"dirty": False}

    sources = list(walk_source_files(root, ns.pattern, lang_codes))
    if not sources:
        logger.warning(
            "No Markdown files matched pattern '%s' under %s", ns.pattern, root
        )
        return

    logger.info("Found %d source file(s)", len(sources))

    with concurrent.futures.ThreadPoolExecutor(max_workers=ns.workers) as pool:
        futures = [
            pool.submit(
                translate_one_file,
                client,
                src,
                lang,
                ns.model,
                ns.force,
                cache,
                cache_dirty,
            )
            for src in sources
            for lang in lang_codes
        ]

        for fut in concurrent.futures.as_completed(futures):
            try:
                fut.result()
            except Exception as exc:  # pragma: no cover
                logger.error("Task failed: %s", exc)

    if cache_dirty["dirty"]:
        save_cache(cache_path, cache)
        logger.debug("Cache updated → %s", cache_path)


if __name__ == "__main__":  # pragma: no cover
    main()
