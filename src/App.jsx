import { useState } from "react";
import { SHIP_LABEL, seedOrders } from "./seed.js";

function liveSkus(order) {
  return order.skus.filter((s) => !s.cancelled);
}

function allLiveDelivered(order) {
  const live = liveSkus(order);
  return live.length > 0 && live.every((s) => s.delivered);
}

function shipNoteFor(order) {
  if (order.allCancelled) return "partial_ordered";
  const live = liveSkus(order);
  if (live.length === 0) return "partial_ordered";
  const shipped = live.filter((s) => s.shipped).length;
  if (shipped === 0) return order.shipNote === "ordered" ? "ordered" : "ordered";
  if (shipped < live.length) return "partial_shipped";
  return "shipped";
}

export default function App() {
  const [orders, setOrders] = useState(seedOrders);
  const [tab, setTab] = useState("ordered");
  const [selectedId, setSelectedId] = useState("DL-224");
  const [printOpen, setPrintOpen] = useState(false);
  const [speakOpen, setSpeakOpen] = useState(false);
  const [toast, setToast] = useState("");

  const selected = orders.find((o) => o.id === selectedId) ?? orders[0];
  const ordered = orders.filter((o) => o.queue === "ordered");
  const atBranch = orders.filter((o) => o.queue === "at_branch");
  const list = tab === "ordered" ? ordered : atBranch;

  function select(id) {
    setSelectedId(id);
    setPrintOpen(false);
  }

  function toggleDelivered(skuId) {
    if (selected.queue !== "ordered") return;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== selected.id) return o;
        return {
          ...o,
          skus: o.skus.map((s) => {
            if (s.id !== skuId || s.cancelled) return s;
            const next = !s.delivered;
            return { ...s, delivered: next, _dirty: next };
          }),
        };
      }),
    );
    setToast("Tick saved on screen only. No print. Persist is Confirm.");
  }

  function confirmReceipt() {
    const dirty = liveSkus(selected).filter((s) => s.delivered && s._dirty);
    if (dirty.length === 0) {
      setToast("Nothing new to confirm.");
      return;
    }
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== selected.id) return o;
        const next = {
          ...o,
          skus: o.skus.map((s) => ({ ...s, _dirty: false })),
        };
        if (allLiveDelivered(next)) {
          next.queue = "at_branch";
          next.deliveredOn = "2026-10-12";
          next.note = next.tev ? "appointment_pending" : next.email ? null : "call_customer";
          next.shipNote = null;
        }
        return next;
      }),
    );
    setPrintOpen(true);
    setToast("Confirm persisted. Print offered every time — including partial.");
  }

  function checkAll() {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== selected.id) return o;
        return {
          ...o,
          skus: o.skus.map((s) =>
            s.cancelled || s.delivered ? s : { ...s, delivered: true, _dirty: true },
          ),
        };
      }),
    );
  }

  const noteLabel = {
    call_customer: "Call customer",
    appointment_pending: "Appointment pending",
  };

  return (
    <div className="app">
      <aside className="nav">
        <div className="brand">
          Deskline
          <span>Personal proto · not a client build</span>
        </div>
        <button type="button" className="nav-item is-on">
          Try-on desk
        </button>
        <button type="button" className="nav-item" disabled>
          Catalog (out)
        </button>
        <button type="button" className="speak-btn" onClick={() => setSpeakOpen(true)}>
          90-second talk track
        </button>
      </aside>

      <section className="list">
        <div className="tabs">
          <button type="button" className={tab === "ordered" ? "is-on" : ""} onClick={() => setTab("ordered")}>
            Ordered {ordered.length}
          </button>
          <button type="button" className={tab === "at_branch" ? "is-on" : ""} onClick={() => setTab("at_branch")}>
            At branch {atBranch.length}
          </button>
        </div>
        <ul>
          {list.map((o) => {
            const note = o.queue === "ordered" ? shipNoteFor(o) : o.note;
            return (
              <li key={o.id}>
                <button
                  type="button"
                  className={`card${o.id === selected.id ? " is-sel" : ""}${o.allCancelled ? " is-red" : ""}`}
                  onClick={() => {
                    select(o.id);
                    setTab(o.queue === "at_branch" ? "at_branch" : "ordered");
                  }}
                >
                  <div>
                    <strong>{o.id}</strong>
                    <em>{o.customer}</em>
                  </div>
                  <div className="card-meta">
                    {o.queue === "ordered" && o.shippedOn ? <small>{o.shippedOn}</small> : null}
                    {o.queue === "ordered" && !o.shippedOn ? <small className="mute">No date yet</small> : null}
                    {o.queue === "at_branch" && o.note ? (
                      <span className="chip chip-note">{noteLabel[o.note]}</span>
                    ) : null}
                    {o.queue === "ordered" && note ? (
                      <span className={`chip chip-${note}`}>{SHIP_LABEL[note]}</span>
                    ) : null}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <main className="detail">
        {selected ? (
          <>
            <header>
              <div>
                <h1>{selected.id}</h1>
                <p>{selected.customer}</p>
              </div>
              {selected.tev ? (
                <span className="pill">Appointment {selected.tev.when}</span>
              ) : (
                <span className="pill pill-empty">No appointment scheduled</span>
              )}
            </header>

            {selected.queue === "ordered" ? (
              <p className="rule">
                Ordered sub-status is <strong>shipment only</strong>. Trial / Ready for trial does not belong
                here.
              </p>
            ) : (
              <p className="rule">
                At branch: frames are in. Sub-status is <strong>Call</strong> or <strong>Appointment</strong> — not
                Shipped.
              </p>
            )}

            <ul className="skus">
              {selected.skus.map((s) => (
                <li key={s.id} className={s.cancelled ? "is-x" : ""}>
                  <div>
                    <strong>{s.name}</strong>
                    <span>{s.meta}</span>
                  </div>
                  <div className="sku-right">
                    {s.shipped && !s.cancelled ? <span className="chip chip-shipped">Shipped</span> : null}
                    {s.cancelled ? (
                      <span className="chip chip-partial_ordered">Cancelled</span>
                    ) : selected.queue === "ordered" ? (
                      <label>
                        <input
                          type="checkbox"
                          checked={s.delivered}
                          onChange={() => toggleDelivered(s.id)}
                        />
                        Delivered
                      </label>
                    ) : (
                      <span className="chip chip-note">In store</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {selected.queue === "ordered" && !selected.allCancelled ? (
              <footer>
                <button type="button" className="ghost" onClick={checkAll}>
                  Check all
                </button>
                <button type="button" className="primary" onClick={confirmReceipt}>
                  Confirm goods receipt
                </button>
              </footer>
            ) : null}
            {toast ? <p className="toast">{toast}</p> : null}
          </>
        ) : null}
      </main>

      {printOpen ? (
        <div className="modal" role="dialog">
          <div>
            <h2>Print order confirmation?</h2>
            <p>Offered after every Confirm — first parcel and last. A lone Delivered tick never opens this.</p>
            <div>
              <button type="button" className="ghost" onClick={() => setPrintOpen(false)}>
                Not now
              </button>
              <button type="button" className="primary" onClick={() => setPrintOpen(false)}>
                Print
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {speakOpen ? (
        <div className="modal" role="dialog">
          <div className="talk">
            <h2>What to say</h2>
            <ol>
              <li>
                <strong>What this is.</strong> I built this in Cursor to prove product locks before engineering —
                fake data, real rules. Not the client app.
              </li>
              <li>
                <strong>Maya Park (DL-224).</strong> Still Ordered. Chip is Partial shipped. Tick Delivered — no
                print. Confirm — print, card stays Ordered until the last SKU.
              </li>
              <li>
                <strong>Mara (red).</strong> All cancelled stays Ordered. No trial chip.
              </li>
              <li>
                <strong>Lea.</strong> Appointment on the header, no date on the card until something ships.
              </li>
              <li>
                <strong>Jonas (At branch).</strong> Now Call customer. Trial lives here, not on Ordered.
              </li>
            </ol>
            <button type="button" className="primary" onClick={() => setSpeakOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
