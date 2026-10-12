/** Fake desk data. No live catalog, no real store. */

export function seedOrders() {
  return [
    {
      id: "DL-224",
      customer: "Maya Park",
      queue: "ordered",
      shipNote: "partial_shipped",
      shippedOn: "2026-10-01",
      email: "maya.park@example.com",
      phone: "+49 40 1000 224",
      tev: { when: "Fri 16 Oct · 14:15" },
      skus: [
        { id: "a", name: "Harbor Aviator", meta: "Black · 52 □ 18", shipped: true, delivered: true },
        { id: "b", name: "Harbor Aviator", meta: "Havana · 54 □ 18", shipped: true, delivered: false },
      ],
    },
    {
      id: "DL-208",
      customer: "Soren Vale",
      queue: "ordered",
      shipNote: "shipped",
      shippedOn: "2026-10-01",
      email: "soren.vale@example.com",
      phone: "+49 40 1000 208",
      tev: null,
      skus: [
        { id: "a", name: "North Wire", meta: "Silver · 48 □ 20", shipped: true, delivered: false },
      ],
    },
    {
      id: "DL-207",
      customer: "Erik Schiff",
      queue: "ordered",
      shipNote: "partial_shipped",
      shippedOn: "2026-10-01",
      email: null,
      phone: "+49 40 1000 207",
      tev: null,
      skus: [
        { id: "a", name: "Coast Round", meta: "Tortoise · 50 □ 21", shipped: true, delivered: false },
        { id: "b", name: "Coast Round", meta: "Green · 50 □ 21", shipped: false, delivered: false },
      ],
    },
    {
      id: "DL-206",
      customer: "Mara Vogel",
      queue: "ordered",
      shipNote: "partial_ordered",
      shippedOn: null,
      allCancelled: true,
      email: "mara.vogel@example.com",
      phone: null,
      tev: null,
      skus: [
        { id: "a", name: "Studio Cat-eye", meta: "Cancelled", shipped: false, delivered: false, cancelled: true },
        { id: "b", name: "Studio Cat-eye", meta: "Cancelled", shipped: false, delivered: false, cancelled: true },
      ],
    },
    {
      id: "DL-203",
      customer: "Lea Nguyen",
      queue: "ordered",
      shipNote: "ordered",
      shippedOn: null,
      email: "lea.nguyen@example.com",
      phone: "+49 40 1000 203",
      tev: { when: "Tue 20 Oct · 10:00" },
      skus: [
        { id: "a", name: "Piazza Square", meta: "Black · 51 □ 19", shipped: false, delivered: false },
      ],
    },
    {
      id: "DL-190",
      customer: "Jonas Lang",
      queue: "at_branch",
      shipNote: null,
      shippedOn: "2026-09-28",
      deliveredOn: "2026-10-03",
      email: null,
      phone: "+49 40 1000 190",
      tev: null,
      note: "call_customer",
      skus: [
        { id: "a", name: "Harbor Aviator", meta: "Gold · 52 □ 18", shipped: true, delivered: true },
      ],
    },
  ];
}

export const SHIP_LABEL = {
  ordered: "Ordered",
  partial_ordered: "Partial ordered",
  partial_shipped: "Partial shipped",
  shipped: "Shipped",
};
