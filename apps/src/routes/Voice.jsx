import { useEffect, useMemo, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import BackFab from "../components/BackFab.jsx";
import Icon from "../components/Icon.jsx";
import contacts from "../mock/contacts.js";

export default function Voice() {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  const recogRef = useRef(null);

  const byName = useMemo(() => {
    const map = new Map();
    contacts.forEach(c => map.set(c.name.toLowerCase(), c));
    return map;
  }, []);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    setSupported(true);
    const r = new SR();
    r.lang = "es-ES";           // español
    r.interimResults = true;
    r.continuous = false;

    r.onresult = (ev) => {
      let txt = "";
      for (const res of ev.results) txt += res[0].transcript;
      setText(txt);

      // intent simple: "llama a X" / "quiero llamar a X"
      const m = /llama(?:r)?(?: a)? ([a-záéíóúñ\s]+)/i.exec(txt);
      if (m && m[1]) {
        const name = m[1].trim().toLowerCase();
        const c = byName.get(name);
        if (c) {
          r.stop();
          setListening(false);
          // abrir discador
          window.location.href = `tel:${c.phone}`;
        }
      }
    };
    r.onend = () => setListening(false);
    recogRef.current = r;
  }, [byName]);

  const toggle = () => {
    if (!supported) return;
    if (listening) { recogRef.current?.stop(); setListening(false); }
    else { setText(""); recogRef.current?.start(); setListening(true); }
  };

  return (
    <div className="screen">
      <Header />

      <header className="screen-head" style={{marginTop:6}}>
        <h1 className="screen-title">Comandos por voz</h1>
        <div className="caption">Prueba: “llama a hija”, “llamar a Carlos”</div>
      </header>

      <main id="main" className="screen-main">
        <section className="card" style={{display:"grid", gap:12, placeItems:"center"}}>
          <div className="gc-meter" style={{width:"100%"}} />

          <div className={"mic-wrap" + (listening ? " is-on" : "")} onClick={toggle} role="button" aria-pressed={listening}>
            <Icon name="mic" />
          </div>

          <div className="voice-wave" aria-hidden />
          <div className="muted" style={{textAlign:"center"}}>
            {supported
              ? (text || (listening ? "Escuchando…" : "Toca el micrófono para comenzar"))
              : "Este navegador no soporta reconocimiento de voz"}
          </div>
        </section>
      </main>

      <BackFab />
    </div>
  );
}
