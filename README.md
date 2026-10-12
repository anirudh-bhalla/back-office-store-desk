# Deskline

Personal **clickable prototype** of an in-store try-on desk. Fake customers, real product rules. Not a Fielmann / Peppa build. Not for a client repo.

Built with Cursor the same way a UX proto is built: screens + toy data + locks you can click.

## Run

```bash
cd ~/Documents/Projects/deskline-proto
# Node 18+ (from peppa: mise exec -- npm install && mise exec -- npm run dev)
npm install
npm run dev
```

Open http://localhost:5174

## What to click in an interview

1. **Maya Park (DL-224)** — Ordered, **Partial shipped**. Tick the open frame: no print. **Confirm goods receipt**: print dialog, card stays Ordered until the last frame.
2. **Mara Vogel (red)** — all cancelled stays Ordered. No “Ready for trial”.
3. **Lea Nguyen** — appointment in the header; **no date** on the card (nothing shipped).
4. **Jonas Lang (At branch)** — **Call customer**. Trial / follow-up lives here.

Bottom-left: **90-second talk track**.

## What this proves (say this)

- I use Cursor to **build**, not only to write tickets.
- I lock the journey in a clickable lie before engineering: shipment chip ≠ column; tick ≠ print; trial ≠ Ordered.
- Fake catalog/orders on purpose. No API. The rules are the product.

## Do not

- Push this into `fielmann-digital/peppa`.
- Show Fielmann mocks or say this is Peppa.
- Claim RAG / embeddings. This is a desk proto.
