import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import { getUnreadCount } from "../services/notifications.js";

export default function Header() {
  const nav = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const update = () => setUnread(getUnreadCount());
    update();                         // inicial
    const onNotify = (e) => setUnread(e.detail?.unread ?? getUnreadCount());
    window.addEventListener("gc:notify", onNotify);
    window.addEventListener("storage", update); // si cambia en otra pestaña
    window.addEventListener("focus", update);   // al volver a la app
    return () => {
      window.removeEventListener("gc:notify", onNotify);
      window.removeEventListener("storage", update);
      window.removeEventListener("focus", update);
    };
  }, []);

  return (
    <header className="app-header">
      <button
        className="icon-btn"
        aria-label="Menú"
        onClick={() => window.dispatchEvent(new CustomEvent("gc:drawer", { detail: { open: true } })) }
      >
        <Icon name="menu" />
      </button>
      <div className="spacer" />
      <button
        className="icon-btn bell"
        aria-label="Notificaciones"
        onClick={() => nav("/notifications")}
      >
        <Icon name="bell" />
        {unread > 0 && <span className="badge">{unread}</span>}
      </button>
    </header>
  );
}
