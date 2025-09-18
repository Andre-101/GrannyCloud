import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  readAll, markAllRead, clearAll, markOneRead, removeOne
} from "../services/notifications.js";
import BottomNav from "../components/BottomNav.jsx";
import Icon from "../components/Icon.jsx";

function iconByType(type) {
  switch (type) {
    case "workshop": return "calendar";
    case "reminder": return "bellDot";
    default:         return "megaphone";
  }
}
function formatWhen(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  const now = new Date();
  const diff = (now - d) / 1000; // s
  if (diff < 60) return "hace unos segundos";
  if (diff < 3600) return `hace ${Math.round(diff/60)} min`;
  if (diff < 86400) return `hace ${Math.round(diff/3600)} h`;
  return d.toLocaleDateString();
}

export default function Notifications() {
  const nav = useNavigate();
  const [items, setItems] = useState([]);

  const refresh = () => setItems(readAll());

  useEffect(() => {
    refresh();
    const onNotify = () => refresh();
    window.addEventListener("gc:notify", onNotify);
    return () => window.removeEventListener("gc:notify", onNotify);
  }, []);

  return (
    <div className="nf-wrap">
      <header className="wd-header">
        <button className="wd-back" aria-label="Volver" onClick={() => nav(-1)}>
          <Icon name="arrowLeft" />
        </button>

        <div className="spacer" />

        {/* Acciones */}
        <div className="nf-toolbar">
          <button className="nf-action" onClick={() => { markAllRead(); refresh(); }}>
            Marcar todo leído
          </button>
          <button className="nf-action danger" onClick={() => { clearAll(); refresh(); }}>
            Borrar todo
          </button>
        </div>
      </header>

      <main id="main" className="nf-main">
        <h1 className="wd-title h2-responsive">Notificaciones</h1>

        <section className="nf-list">
          {items.length === 0 && <p style={{ color: "var(--muted)" }}>No tienes notificaciones.</p>}

          {items.map((n) => (
            n.image ? (
              /* === Card con imagen (hero) === */
              <article key={n.id} className={"nf-card media" + (n.unread ? " unread" : "")}>
                <div className="nf-hero">
                  <img src={n.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  <div className="nf-hero-pill">{n.title}</div>
                  <div className="nf-hero-ico"><Icon name={iconByType(n.type)} /></div>
                </div>

                <div className="nf-body">
                  <div className="nf-meta">{formatWhen(n.ts)}</div>
                  <div className="nf-bar" />
                </div>

                <div className="nf-right">
                  {n.unread && (
                    <button className="nf-mini" title="Marcar leído" onClick={() => { markOneRead(n.id); setItems(readAll()); }}>
                      ✓
                    </button>
                  )}
                  <button className="nf-mini danger" title="Eliminar" onClick={() => { removeOne(n.id); setItems(readAll()); }}>
                    ×
                  </button>
                </div>
              </article>
            ) : (
              /* === Layout compacto (sin imagen) === */
              <article key={n.id} className={"nf-card" + (n.unread ? " unread" : "")}>
                <div className="nf-left">
                  <div className="nf-ico"><Icon name={iconByType(n.type)} /></div>
                </div>

                <div className="nf-body">
                  <div className="nf-title-pill">{n.title}</div>
                  <div className="nf-meta">{formatWhen(n.ts)}</div>
                  <div className="nf-bar" />
                </div>

                <div className="nf-right">
                  {n.unread && (
                    <button className="nf-mini" title="Marcar leído" onClick={() => { markOneRead(n.id); setItems(readAll()); }}>
                      ✓
                    </button>
                  )}
                  <button className="nf-mini danger" title="Eliminar" onClick={() => { removeOne(n.id); setItems(readAll()); }}>
                    ×
                  </button>
                </div>
              </article>
            )
          ))}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
