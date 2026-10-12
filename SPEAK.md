# 90-second script

“This is Deskline — a proto I built in Cursor to show how I lock an in-store try-on desk before we write production.

Three rules I can click:

One: the Ordered list only shows **shipment** — Ordered, Partial shipped, Shipped. Not trial. Mara stays Ordered in red if everything is cancelled.

Two: **Delivered tick** does not print. **Confirm goods receipt** prints every time, including a partial wave. The card does not leave Ordered until every live frame is in.

Three: after last confirm, At branch. Follow-up is **Call** or **Appointment** — Jonas is Call. That is a different status from Shipped.

I did not train a model. I pointed Cursor at screens and fake data, same pattern as a UX proto. The judgment is mine. The typing is the agent.”
