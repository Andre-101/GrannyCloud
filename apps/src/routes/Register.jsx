import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/auth.js";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`; // YYYY-MM-DD
}

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", birth:"" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);

    // Validación básica adicional
    if (!form.birth) { setErr("Selecciona tu fecha de nacimiento"); setLoading(false); return; }
    const birth = new Date(form.birth);
    if (Number.isNaN(birth.getTime())) { setErr("Fecha inválida"); setLoading(false); return; }
    if (birth > new Date()) { setErr("La fecha no puede ser futura"); setLoading(false); return; }

    try {
      await register(form);
      nav("/", { replace: true });
    } catch (e) {
      setErr(e.message || "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="screen">
      <header className="screen-head">
        <h1 className="screen-title">Registrarse</h1>
        <div className="caption">GRANNYCLOUD</div>
      </header>

      <form className="form" onSubmit={onSubmit}>
        <Input label="NOMBRE" value={form.name}
               onChange={(v)=>setForm({ ...form, name:v.target ? v.target.value : v })} />
        <Input type="email" label="EMAIL" value={form.email}
               onChange={(v)=>setForm({ ...form, email:v.target ? v.target.value : v })} />
        <Input type="password" label="CONTRASEÑA" value={form.password}
               onChange={(v)=>setForm({ ...form, password:v.target ? v.target.value : v })} />

        {/* Selector nativo de fecha */}
        <Input
          type="date"
          label="FECHA DE NACIMIENTO"
          value={form.birth}
          onChange={(e)=>setForm({ ...form, birth: e.target.value })} // YYYY-MM-DD
          min="1900-01-01"
          max={todayISO()}
        />

        {err && <p className="error">{err}</p>}
        <Button type="submit" loading={loading}>Registrarse</Button>
      </form>

      <footer className="footnote">
        Already Registered? <Link to="/login">Log in here.</Link>
      </footer>
    </main>
  );
}
