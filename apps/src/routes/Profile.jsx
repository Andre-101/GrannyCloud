import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import BottomNav from "../components/BottomNav.jsx";
import Icon from "../components/Icon.jsx";
import { getUser, updateUser } from "../services/auth.js";
import { getEnrollments, unenroll } from "../services/enrollments.js";
import activities from "../mock/activities.js";
import { toast } from "../services/toast.js";

export default function Profile() {
  const [user, setUser] = useState(getUser());
  const [editing, setEditing] = useState(false);

  const [enrolled, setEnrolled] = useState(() => {
   const map = getEnrollments();
   return activities.filter(a => map[a.id]);
  });

  return (
    <div className="screen">
      <Header />

      <header className="screen-head" style={{marginTop:6}}>
        <h1 className="screen-title">Perfil</h1>
        <div className="caption">GRANNYCLOUD</div>
      </header>

      <main id="main" className="screen-main">
        {/* Cabecera + editar */}
        <section className="card" style={{display:"flex",alignItems:"center",gap:16}}>
          <div className="avatar-lg">{(user?.name || "GC").slice(0,1).toUpperCase()}</div>
          <div style={{flex:1}}>
            <div className="lead" style={{fontWeight:800,fontSize:18}}>{user?.name || "Invitado"}</div>
            <div className="muted">{user?.email || "sin email"}</div>
          </div>
          <button className="nf-action" onClick={()=>setEditing(v=>!v)}>
            {editing ? "Cancelar" : "Editar"}
          </button>
        </section>

        {/* Form de edición inline */}
        {editing && (
          <section className="card" style={{display:"grid",gap:12}}>
            <label className="field">
              <span className="field-label">Nombre</span>
              <input
                className="field-input"
                value={user?.name || ""}
                onChange={(e)=>setUser(prev=>({ ...prev, name: e.target.value }))}
                placeholder="Tu nombre"
              />
            </label>
            <label className="field">
              <span className="field-label">Email</span>
              <input
                className="field-input"
                value={user?.email || ""}
                onChange={(e)=>setUser(prev=>({ ...prev, email: e.target.value }))}
                placeholder="tucorreo@ejemplo.com"
                type="email"
              />
            </label>
            <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
              <button className="nf-action" onClick={()=>setEditing(false)}>Cancelar</button>
              <button
                className="btn btn-primary"
                onClick={()=>{
                  const saved = updateUser({ name:user?.name || "", email:user?.email || "" });
                  setUser(saved);
                  setEditing(false);
                  toast.success("Cambios guardados");
                }}
              >
                Guardar
              </button>
            </div>
          </section>
        )}

        {/* Datos básicos */}
        <section className="card">
          <div className="row"><div className="lead">Nombre</div><div className="right">{user?.name || "—"}</div></div>
          <div className="row"><div className="lead">Email</div><div className="right">{user?.email || "—"}</div></div>
        </section>

        {/* Talleres inscritos con acción de baja */}
        <section className="card">
          <div className="lead" style={{marginBottom:8}}>Talleres inscritos</div>

          {enrolled.length === 0 && (
            <div className="muted">Aún no te has inscrito en ningún taller.</div>
          )}

          <div style={{display:"grid", gap:10}}>
            {enrolled.map(a => (
              <div key={a.id} className="gc-card">
                <div className="gc-media">
                  {a.image
                    ? <img src={a.image} alt={a.title} loading="lazy" referrerPolicy="no-referrer"/>
                    : <div className="gc-media-ph"><Icon name="image" size={28}/></div>}
                </div>

                <div className="gc-info">
                  <Link to={`/workshops/${a.id}`} className="gc-title-pill" style={{textDecoration:"none",color:"#fff"}} title={a.title}>
                    {a.title}
                  </Link>
                  <div className="gc-meter" />
                  <div className="muted" style={{fontSize:13}}>Tap para ver detalle</div>
                </div>

                <button
                  className="gc-plus danger"
                  title="Darse de baja"
                  onClick={()=>{
                    unenroll(a.id);
                    setEnrolled(prev => prev.filter(x => x.id !== a.id));
                    toast.info(`Te diste de baja de “${a.title}”`);
                  }}
                >
                  <Icon name="close" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
