# Meridian — CRM / Client Management Dashboard

A UI/UX prototype for a lightweight CRM built for small agencies and B2B service businesses. Designed and built as a self-contained, browser-ready front end — no build step, no dependencies to install.

**[View live prototype →](index.html)** *(open directly in any browser)*

---

## Overview

Small agencies don't need enterprise sales-CRM complexity — they need three things to work well together: a clear view of who's in the pipeline, a client list that shows who needs attention, and a task list that keeps follow-ups from slipping. Meridian is built around that instead of a generic "leads + contacts + deals" template.

The dashboard covers three connected screens:

| Screen | Purpose |
|---|---|
| **Pipeline** | Every active lead, grouped by stage, with deal value and time-in-stage at a glance |
| **Clients** | The existing client base, ranked by engagement health rather than just alphabetically |
| **Tasks** | Follow-ups and reminders across the team, grouped by urgency (Overdue / Today / This week) |

All three share one data model (owners, contacts, engagement history), so a lead that closes in Pipeline becomes the same record managed in Clients — no duplicate entry.

---

## Key features

- ✔ **Lead tracking & pipeline view** — leads grouped by stage (Inquiry → Qualified → Proposal → Negotiation → Won), with per-stage totals and a stacked value-distribution meter
- ✔ **Client list & engagement status** — active / at-risk / dormant status pills, sorted so cooling relationships surface before they become a problem
- ✔ **Engagement pulse** — a five-tick indicator on every lead and client showing the recency pattern of the last five touchpoints (fresh / warm / cold), so relationship health is visible without opening a report
- ✔ **Task tracker & follow-up reminders** — tasks grouped by urgency, with type icons (call / email / proposal), linked client chips, and toggleable completion
- ✔ **Client / lead detail drawer** — click any row for a slide-out panel with deal info, engagement history, and a suggested next step
- ✔ **Fully interactive prototype** — real click states, collapsible sections, and live task-completion toggling, not static mockup images

---

## Tech stack

Plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no npm install.

- `index.html` — page structure and markup for all three views
- `styles.css` — design tokens (color, type, spacing) and component styles
- `script.js` — mock data + rendering logic + interactivity (view switching, drawer, task toggling, stage collapse)

Fonts (Space Grotesk / Source Sans 3 / JetBrains Mono) are loaded from Google Fonts via CDN link tags — an internet connection is needed for the intended typography, but the app functions without it.

---

## Design decisions

**Vertical, not horizontal.** Pipeline stages are stacked and collapsible rather than laid out as side-scrolling kanban columns — the whole dashboard scrolls in one direction, which holds up better on smaller screens and keeps stage totals summarized in a single meter bar at the top instead of requiring horizontal scanning.

**Engagement over pure deal-stage.** Most CRM templates track *stage* obsessively and relationship warmth not at all. For a services agency, the real risk isn't "wrong stage" — it's "haven't spoken to this client in three weeks and didn't notice." The pulse indicator makes that visible everywhere a lead or client appears.

**Flags only when something's wrong.** Rather than a permanent status field on every card, a warning flag (e.g. "Stalled 2 weeks") appears only on leads that need attention — most rows stay quiet, so the ones that aren't quiet stand out.

**Urgency-first task grouping.** Tasks are grouped by *when they're due*, not by client — matching how a solo account manager actually triages a Monday morning.

---

## Folder structure

```
crm-dashboard/
├── index.html      # Markup for Pipeline, Clients, and Tasks views
├── styles.css       # Design tokens + component styles
├── script.js        # Mock data, rendering, and interactivity
└── README.md
```

---

## Running locally

No installation required.

1. Clone the repo
2. Open `index.html` in any modern browser

```bash
git clone <repo-url>
cd crm-dashboard
open index.html   # or double-click the file
```

---

## Use case

Built for a small consulting or creative agency (roughly 3–15 people) where one account lead manages 10–20 active client relationships alongside a live pipeline of new business. The dashboard is designed to answer three questions fast: *what's moving, who's drifting, and what's due today.*

---

## Status

Prototype / portfolio project. Data shown is illustrative, not real client information.
