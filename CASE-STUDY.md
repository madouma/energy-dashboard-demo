# Case Study — Modernizing a Large Angular Frontend for a Hospitality Platform

> **DRAFT — for Mamadou's review before publishing.** Anonymized: no employer or client names, logos, code or data. No metrics are invented — outcomes are described qualitatively only.

**Author:** Mamadou Diop, Senior Frontend Engineer (Angular / TypeScript)

## Context
A large, long-lived Angular application serving a hospitality platform — many screens, many contributors over time, and a template and component style that predated modern Angular. The work was enterprise frontend architecture and modernization, carried out as part of a senior frontend role.

## The problem
- Templates used older Angular patterns, which made screens harder to read, change and review consistently.
- Inconsistent structure across features slowed new work — similar problems were solved in different ways in different places.
- A new contact-center dialer needed to be integrated alongside an existing dialer, without disrupting the agents who rely on it all day.

## Approach
1. **Template refactoring to modern control flow** — migrating templates to Angular's modern built-in control flow, feature by feature, so changes stayed reviewable and low-risk.
2. **Enterprise frontend architecture** — tightening component structure and shared patterns so new screens follow a clear, repeatable shape instead of inventing their own.
3. **Dialer integration alongside the existing system** — integrating a second contact-center dialer next to the incumbent one, keeping the existing workflow intact while the new integration was introduced.

## Outcome
- A more consistent, modern codebase that is easier to read, review and extend.
- New work follows clearer patterns, reducing one-off implementations.
- Two dialer systems integrated in the same frontend without replacing the workflow agents already knew.

*Outcomes are stated qualitatively on purpose — no confidential figures, volumes or results are shared.*

## Skills shown
Angular (modern control flow, enterprise architecture), TypeScript, large-codebase refactoring, third-party / contact-center integration, incremental modernization without a risky rewrite.

---
**Companion demo:** Real-time Energy Dashboard — https://madouma.github.io/energy-dashboard-demo/ · Code: https://github.com/madouma/energy-dashboard-demo
