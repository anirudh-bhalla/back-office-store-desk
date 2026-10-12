---
artifact_contract: ce-handoff/v1
created_at: 2026-10-12T12:49:00Z
title: Peppa desk + personal proto session
resume_focus: Tickets and boards are on GitHub. Personal proto is a separate repo. Local Undo does not touch issues.
---

# Session handoff (12 Oct 2026)

This chat is also kept in Cursor Agent history. Reopen it from the chat list. In a new chat, @ this file.

## Do not confuse

| Thing | Where | Undo / delete local files |
|---|---|---|
| Peppa tickets + org project 21 | GitHub `fielmann-digital/peppa` | **Untouched** |
| Personal proto | https://github.com/anirudh-bhalla/back-office-store-desk | GitHub **kept**. Local files can vanish; restore with `git restore .` |
| This Cursor chat | Agent history | Stays unless you delete the chat |

## Peppa product locks (this thread)

- Print on **every Confirm goods receipt** (#703). Lone Delivered tick does **not** print (#704 out).
- Shipment sub-status on **Try-on orders Ordered cards** = same matrix as Overview #597. CR: **#756** (Intake CR, Status New). Linked on #597, #598, #600, #626, #620, #715, #717, #720.
- **Ready for trial / Trial outcome open** is **not** an Ordered status. @andrnvc on #756, #737, #588.
- Return-by **21 calendar days**. TEV booked → never Call customer.
- Header chips ≠ rail ≠ left-column sub-status (#715 / #716 / #717).
- Do not edit #392. Do not mention WP 012 or #164–#170. Business cards: project 21, not Kanban 16.

## Personal proto

- Local (machine): `/Users/BhalAni/Documents/Projects/deskline-proto`
- GitHub: https://github.com/anirudh-bhalla/back-office-store-desk
- Run: `npm run dev` → http://localhost:5174
- UI name: **Back office store desk**. Fake data. Not Peppa.

## If local proto files disappear again

```bash
cd ~/Documents/Projects/deskline-proto
git restore .
```

GitHub still has `src/App.jsx` and the rest. Do not recreate under `fielmann-digital/peppa`.
