import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";
import { getUser, logout } from "../services/auth.js";

export default function SideDrawer() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const user = getUser(); // { name, email } (mock)

  // Escucha evento global para abrir/cerrar
  useEffect(() => {
    const onToggle = (e) => setOpen((p) => e.detail?.open ?? !p);
    window.addEventListener("gc:drawer", onToggle);
    return () => window.removeEventListener("gc:drawer", onToggle);
  }, []);

  // Cierra al navegar
  function closeAnd(to) {
    setOpen(false);
    if (to) nav(to);
  }

  return (
    <>
      {/* overlay */}
      <div
        className={"drawer-overlay" + (open ? " is-open" : "")}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* panel */}
      <aside className={"drawer" + (open ? " is-open" : "")} aria-hidden={!open}>
        {/* header usuario */}
        <div className="drawer-head">
          <div className="avatar">{(user?.name || "GC").slice(0,1).toUpperCase()}</div>
          <div className="uinfo">
            <div className="uname">{user?.name || "Invitado"}</div>
            <div className="uemail">{user?.email || ""}</div>
          </div>
          <button className="icon-x" onClick={() => setOpen(false)} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>

        {/* links */}
        <nav className="drawer-nav">
          <Link to="/" onClick={()=>closeAnd("/")} className="navlink"><Icon name="home" /> <span>Inicio</span></Link>
          <Link to="/notifications" onClick={()=>closeAnd("/notifications")} className="navlink"><Icon name="bell" /> <span>Notificaciones</span></Link>
          <button className="navlink" pressable onClick={()=>closeAnd("/profile")}><Icon name="user" /> <span>Perfil</span></button>
          <button className="navlink" pressable onClick={()=>closeAnd("/settings")}><Icon name="settings" /> <span>Configuración</span></button>
        </nav>

        <div className="drawer-foot">
          <button
            className="logout"
            pressable
            onClick={() => { logout(); setOpen(false); nav("/login", { replace:true }); }}
          >
            <Icon name="logout" /> <span>Salir</span>
          </button>
        </div>
      </aside>
    </>
  );
}
