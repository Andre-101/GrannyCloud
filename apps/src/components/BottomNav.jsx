import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function BottomNav() {
  const { pathname } = useLocation();
  const HIDE_ON = ["/calls", "/voice"];            // 👈 ocultar aquí
  if (HIDE_ON.some(p => pathname.startsWith(p))) return null;

  const isActive = (to) => pathname.startsWith(to);

  return (
    <nav className="bottom-nav" pressable role="navigation" aria-label="Acciones rápidas">
      <Link className={`round-action ${isActive("/calls") ? "active" : ""}`} to="/calls" aria-label="Llamadas">
        <Icon name="phone" />
      </Link>
      <Link className={`round-action outline ${isActive("/voice") ? "active" : ""}`} to="/voice" aria-label="Comandos por voz">
        <Icon name="mic" />
      </Link>
    </nav>
  );
}
