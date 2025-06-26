**Product Requirements Document (PRD)**

**Project Title:** mikomanko.io — Personal Developer Website

**Owner:** mikomanko

**Purpose:**
To create a clean, modern, dark-mode-enabled personal website hosted on Hostinger. The site will showcase the developer's skills, professional experience, and provide a platform for publishing technical and philosophical blog content.

**Goals:**

* Promote professional experience and skills as a .NET developer
* Share blog posts related to technical development and philosophical reflections
* Provide a minimal, stylish, and responsive web experience
* Ensure easy maintenance with Hugo (Go-based static site generator)
* Host on an existing domain: mikomanko.io via Hostinger

**Target Audience:**

* Employers or recruiters evaluating technical capabilities
* Other developers or technologists
* Philosophical and technical blog readers

**Core Technologies:**

* Hugo (Go-based static site generator)
* Markdown for content
* Minimal CSS for styling (no or minimal JavaScript)
* Hostinger for deployment (FTP or Git)

**Design Requirements:**

* Dark mode by default
* Sleek, minimalist design
* Responsive on desktop and mobile
* Sans-serif system font (e.g., Inter or Roboto)
* Accessible, clean, and fast

**Pages and Content Overview:**

---

### 1. Home Page (`/content/_index.md`)

**Purpose:** Introduction and branding

**Content:**

* Handle: `mikomanko`
* Tagline: ".NET Developer • System Thinker • Minimalist Coder"
* Location: Edinburgh, Scotland, United Kingdom
* Quote:

  > "Simplicity is not the absence of complexity, but the clarity to navigate it."
* Short welcome message

---

### 2. About Page (`/content/about/_index.md`)

**Purpose:** Describe professional identity and philosophy

**Content:**

* .NET developer focus
* Cross-platform experience
* Emphasis on clarity, maintainability, and systems thinking
* Intention behind the blog and the site

---

### 3. Projects Page (`/content/projects/_index.md`)

**Purpose:** Showcase past and current projects

**Projects:**

* **Fanbase Platform**: MAUI, config tooling, Redis, JWT, API cache
* **CV Wallet**: Financial credential tooling, .NET 6, EF Core
* **Rockstar Games**: Audio tools, content pipelines, internal UX improvements
* **Code Tank**: ASP.NET MVC, reusable components, enterprise web apps

---

### 4. Skills Page (`/content/skills/_index.md`)

**Purpose:** Display technical proficiency

**Sections:**

* **Languages:** C#, HTML/CSS, JS (minimal), SQL
* **Frameworks:** .NET MAUI, ASP.NET Core, Blazor Server, EF Core
* **Tools:** Redis, Git, Azure, Hugo, REST APIs
* **Concepts:** Clean architecture, caching, configuration, platform development

---

### 5. Blog Index Page (`/content/blog/_index.md`)

**Purpose:** Introduction to blog content

**Content:**

* Explanation of blog focus (technical + philosophical)
* Mention of tagging system

---

### 6. Contact Page (`/content/contact/_index.md`)

**Purpose:** Provide contact details for networking and collaboration

**Fields:**
* Email: `komanmi@proton.me` (to be replaced by owner)
* GitHub: [https://github.com/mikoman](https://github.com/mikoman)
* LinkedIn: [https://www.linkedin.com/in/nikolaosmanko/](https://www.linkedin.com/in/nikolaosmanko/)

---

### 7. CSS Styling (`/static/css/style.css`)

**Features:**

* Dark background (#121212)
* Light text (#e0e0e0)
* Accent color for links (#80cbc4)
* Minimal spacing and visual hierarchy
* Basic typography

---

**Layout Templates Required:**

* `layouts/_default/baseof.html`: Base HTML scaffold (includes nav/footer)
* `layouts/_default/list.html`: For list-type pages (blog index, skills, etc.)
* `layouts/_default/single.html`: For detail pages (individual posts, project detail if added)
* `layouts/index.html`: For the homepage

---

**Additional Notes:**

* Email, GitHub, and LinkedIn will be edited directly in markdown
* Blog section will support Markdown-based posts and tagging
* No use of JavaScript libraries or heavy front-end frameworks
* Clean separation of layout and content
* Owner prefers full manual control over styling and updates

**Next Steps:**

* Add blog post content
* Define custom favicon and logo (TBD)
* Deploy using Hostinger's file manager or FTP
* Optional: Setup custom RSS feed and sitemap for SEO
