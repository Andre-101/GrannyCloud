import { useEffect, useState } from "react";

export default function ToastHub() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    function onToast(e) {
      const t = e.detail;
      setItems(prev => [...prev, t]);
      // autodestruir
      const id = t.id;
      setTimeout(() => {
        setItems(prev => prev.filter(x => x.id !== id));
      }, t.duration ?? 2600);
    }
    window.addEventListener("gc:toast", onToast);
    return () => window.removeEventListener("gc:toast", onToast);
  }, []);

  return (
    <div className="toast-wrap" aria-live="polite" aria-atomic="true">
      {items.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <div className="dot" />
          <div className="msg">{t.message}</div>
          <button
            className="x"
            onClick={() => setItems(prev => prev.filter(x => x.id !== t.id))}
            aria-label="Cerrar notificación"
          >×</button>
        </div>
      ))}
    </div>
  );
}
