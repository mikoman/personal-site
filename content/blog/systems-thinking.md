---
title: "Systems Thinking: Beyond the Code"
date: 2025-06-10
description: "How understanding systems helps us build better software and make better decisions"
tags: ["systems-thinking", "philosophy", "architecture", "dotnet", "cqrs", "mediatr"]
---

Software development is often taught as a series of isolated skills: learning a language, mastering a framework, or understanding design patterns. I have found the ability to think in systems to be the most valuable and durable skill.

Frameworks change and APIs evolve. The ability to zoom out, see the shape of a problem, and reason about how everything fits together is a skill that persists and scales.

---

## 🧠 What is Systems Thinking?

Systems thinking is the practice of understanding how things influence one another within a whole. It involves looking at the **relationships**, **flows**, **feedback loops**, and **emergent behaviors** that arise from the interaction of parts.

Pioneering systems analyst **Donella H. Meadows** described a system as "an interconnected set of elements that is coherently organized in a way that achieves something." In software, this means we look at the entire context of our code. We ask:

* Where do the inputs to this function originate?
* What are the downstream consequences if this API fails?
* Who depends on this data and what are their usage patterns?
* How does this architectural decision enable or constrain future development?

This approach helps us build code that lives well **within a living ecosystem**.

* **Source**: For a foundational understanding, explore Donella H. Meadows' book, *"Thinking in Systems: A Primer."*

---

## 🧱 From Code to Architecture: The CV Wallet Example

On the **CV Wallet** project, the goal was to build a trusted recruitment platform where candidates could have their credentials verified, giving recruiters confidence in their applications. The system consisted of a .NET MAUI client application for users and a .NET Web API backend that handled the core logic. Applying a systems thinking lens from the start was crucial for its design.

The architecture was built using patterns like **CQRS (Command Query Responsibility Segregation)** with the **MediatR** library to decouple components within the API. This was an intentional choice to handle the different pressures on the system.

* **Commands (The 'Write' Side):** When a candidate uploaded their CV or initiated an identity check, the system was executing a 'Command'. Its job was to handle the request reliably and start a process.
* **Queries (The 'Read' Side):** When a recruiter searched for candidates or viewed a profile, the system was performing a 'Query'. This needed to be fast and efficient, showing an aggregated view of the candidate's verified data.

CQRS allowed us to optimize these two paths independently. The 'write' side could focus on data consistency, while the 'read' side could use a simplified data model tailored for high-speed lookups.

The most complex flow was user identity verification. We used a third-party service where users would upload an ID document and a selfie. A systems approach using MediatR made this manageable and resilient within a single application process:

1.  A user on the .NET MAUI app submits their documents for verification.
2.  The .NET Web API controller receives this request and sends a `SubmitVerificationCommand` using MediatR. It immediately responds to the user, letting them know the process has started.
3.  An asynchronous `IRequestHandler` for that command takes over *within the same process*. It handles the entire multi-step communication with the third-party verification API using non-blocking `async/await` calls.
4.  This logical decoupling meant the user and the initial web request thread were not blocked waiting for the slow external service to respond.

This approach also made the system extensible. We had already planned for future diploma and degree verification. With this architecture, adding a new `DiplomaVerification` flow would mean creating a new set of MediatR commands and handlers, which could be implemented and tested in isolation before being integrated into the main system.

---

## 🌐 Beyond the Technical

Systems thinking extends to the entire socio-technical environment of a project. It helps us see how:

* **Business rules** shape technical constraints.
* **Usage patterns** create pressure on certain services.
* **Team structures** influence the architecture.
* **External vendors or APIs** introduce risk and inertia.

This is often described by **Conway's Law**, which observes that organizations design systems that mirror their own communication structures. In the CV Wallet project, having a dedicated, decoupled flow for third-party verification acknowledged its importance and risk, isolating it so a specific part of the codebase could own that relationship.

* **Source**: Melvin Conway first described this concept in his 1968 paper, *"How Do Committees Invent?."*

---

## 🛠️ Practical Applications

Here’s how systems thinking appears in my daily workflow:

1.  **Before writing code** I map out what needs to happen, including the data flow, the constraints, and the risks. If a feature seems overly simple, I ask *why* and check for hidden complexity or unstated assumptions.

2.  **During code reviews** I look at the diff and ask: “What other modules does this touch? Is this assuming something fragile? What else could be affected if this changes later?” This helps identify potential ripple effects.

3.  **When debugging** I perform root cause analysis across layers, following issues from frontend symptoms to backend triggers and infrastructure bottlenecks. I look at logs from multiple services to understand the full sequence of events.

4.  **While designing architecture** I try to see what we will wish we had six months from now. I evaluate whether today’s choices make that future state easier or harder to reach, favoring options that preserve flexibility.

---

## 🔁 Feedback Loops and Fragility

A key insight from systems thinking is that **every system has feedback loops**. These loops are often invisible until they cause a problem. In the CV Wallet verification flow, if the third-party API slowed down, a naive, synchronous design would cause API request threads to be blocked. Under load, this could lead to thread pool exhaustion, making the entire API unresponsive.

Our in-process, asynchronous design created a **stabilizing mechanism**. By using MediatR to hand off the long-running work to an `async` handler, the initial HTTP request thread was freed almost instantly. This prevents a slowdown in one external dependency from causing a cascading failure across our whole system, keeping the API responsive for other users.

---

## 🧭 Philosophy Meets Engineering

This systems lens connects directly to my philosophical interests. Philosophy, at its core, is about **understanding how concepts relate and form a coherent whole**.

Good software design shares this goal. A coherent system is one where:
* Data has a clear place and purpose.
* Decisions are explainable and traceable.
* Behaviors are predictable under various conditions.
* Surprises are rare and the system is resilient enough to recover from them.

True elegance lives in the relationships between components and the clarity of the overall system.

---

## 🔚 Conclusion

Systems thinking has made me a better developer because I understand the context my code lives in. Whether I am designing an asynchronous workflow, optimizing a database query, or reviewing a Blazor component, I ask the same question:

**“How does this fit into the bigger picture?”**

When you think in flows and effects, your perspective shifts. You begin solving problems within their context and **designing change with intent**.

---

*How do you approach systems thinking in your work? What helped you start seeing the bigger picture?*