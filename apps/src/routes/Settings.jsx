import Header from "../components/Header.jsx";
import BottomNav from "../components/BottomNav.jsx";
import Icon from "../components/Icon.jsx";
import { getTheme, setTheme, toggleTheme } from "../services/theme.js";
import { useState } from "react";

export default function Settings() {
  const [theme, setState] = useState(getTheme());

  function onSelect(val){
    setTheme(val);
    setState(val);
  }

  return (
    <div className="screen">
      <Header />

      <header className="screen-head" style={{marginTop:6}}>
        <h1 className="screen-title">Configuración</h1>
        <div className="caption">Preferencias de la app</div>
      </header>

      <main id="main" className="screen-main">
        <section className="card">
          <div className="row">
            <Icon name="settings" />
            <div>
              <div className="lead">Cambiar contraseña</div>
              <div className="muted">Demo (mock)</div>
            </div>
            <div className="right">›</div>
          </div>

          {/* Tema */}
          <div className="row" style={{alignItems:"center"}}>
            <Icon name="moon" />
            <div style={{flex:1}}>
              <div className="lead">Tema</div>
              <div className="muted">Claro / Oscuro / Sistema</div>
            </div>

            <div style={{display:"flex", gap:6}}>
              <button
                className="nf-action"
                onClick={() => onSelect("light")}
                aria-pressed={theme==="light"}
              >Claro</button>
              <button
                className="nf-action"
                onClick={() => onSelect("dark")}
                aria-pressed={theme==="dark"}
              >Oscuro</button>
              <button
                className="nf-action"
                onClick={() => onSelect("system")}
                aria-pressed={theme==="system"}
              >Sistema</button>
            </div>
          </div>

          {/* Toggle rápido */}
          <div className="row">
            <Icon name="moon" />
            <div className="lead">Alternar rápido</div>
            <div className="right">
              <button className="btn" onClick={() => setState(toggleTheme())}>
                Cambiar
              </button>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
