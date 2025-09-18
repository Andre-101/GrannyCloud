import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import BackFab from "../components/BackFab.jsx";
import Icon from "../components/Icon.jsx";
import contacts from "../mock/contacts.js";

export default function Calls() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return contacts;
    return contacts.filter(c => c.name.toLowerCase().includes(t));
  }, [q]);

  return (
    <div className="screen">
      <Header />

      <header className="screen-head" style={{marginTop:6}}>
        <h1 className="screen-title">Llamadas</h1>
        <div className="caption">Contactos rápidos</div>
      </header>

      <main id="main" className="screen-main">
        <section className="card" style={{display:"grid", gap:10}}>
          <input
            className="field-input"
            placeholder="Buscar contacto"
            value={q}
            onChange={(e)=>setQ(e.target.value)}
          />
        </section>

        <section className="card">
          {list.map(c => (
            <div key={c.id} className="row">
              <div className="avatar-lg" style={{width:44,height:44,fontSize:18}}>
                {c.name.slice(0,1).toUpperCase()}
              </div>
              <div style={{flex:1}}>
                <div className="lead">{c.name}</div>
                <div className="muted" style={{fontSize:12}}>{c.phone}</div>
              </div>

              {/* Tel: abre el discador nativo en móvil */}
              <a className="nf-mini" title="Llamar" href={`tel:${c.phone}`} aria-label={`Llamar a ${c.name}`}>
                <Icon name="phone" />
              </a>

              {/* WhatsApp (si está instalado abre la app) */}
              <a className="nf-mini" title="WhatsApp" href={`https://wa.me/${c.phone.replace(/\D/g,"")}`} target="_blank" rel="noreferrer">
                WA
              </a>

              {/* Video: demo (podríamos abrir Jitsi/Meet) */}
              <button className="nf-mini" title="Video" onClick={()=>alert("Demo de videollamada")}>
                <Icon name="video" />
              </button>
            </div>
          ))}
        </section>
      </main>

      <BackFab />
    </div>
  );
}
