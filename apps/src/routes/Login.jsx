import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/auth.js";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await login(form.name, form.password);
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
        <h1 className="screen-title accent">Login</h1>
        <div className="caption">GRANNYCLOUD</div>
      </header>

      <form className="form" onSubmit={onSubmit}>
        <Input
          label="NOMBRE"
          value={form.name}
          onChange={(e)=>setForm({ ...form, name: e.target.value })}
        />
        <Input
          type="password"
          label="CONTRASEÑA"
          value={form.password}
          onChange={(e)=>setForm({ ...form, password: e.target.value })}
        />

        {err && <p className="error">{err}</p>}
        <Button type="submit" loading={loading}>Login</Button>
      </form>

      <footer className="footnote">
        Already Registered? <Link to="/register">Log in here.</Link>
      </footer>
    </main>
  );
}
