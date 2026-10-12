# Back office store desk

Clickable prototype of a back-office store desk for try-on orders. Fake customers. Product rules you can drive.

- Ordered cards show **shipment** only: Ordered · Partial ordered · Partial shipped · Shipped.
- Card date appears only after the first live SKU ships.
- All-cancelled stays in Ordered (highlighted).
- A Delivered tick does not print. **Confirm goods receipt** prints every time, including a partial wave.
- The card leaves Ordered only when every live SKU is confirmed.
- At branch follow-up is Call customer or Appointment pending — not a shipment chip, not “Ready for trial” on Ordered.

## Run

```bash
cd ~/Documents/Projects/deskline-proto
npm install
npm run dev
```

Open http://localhost:5174
