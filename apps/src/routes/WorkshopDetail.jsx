import { useMemo, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import activities from "../mock/activities.js";
import Icon from "../components/Icon.jsx";
import BottomNav from "../components/BottomNav.jsx";
import { isEnrolled, toggleEnroll } from "../services/enrollments.js";
import GalleryCarousel from "../components/GalleryCarousel.jsx";
import { pushNotification, getUnreadCount } from "../services/notifications.js";
import { toast } from "../services/toast.js";


export default function WorkshopDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const activity = activities.find(a => a.id === id);
  const [unread, setUnread] = useState(0);

  // fallback si no existe
  if (!activity) {
    return (
      <main className="screen">
        <p>No se encontró el taller.</p>
        <button className="btn" onClick={() => nav(-1)}>Volver</button>
      </main>
    );
  }

  const initial = isEnrolled(activity.id);
  const [enrolled, setEnrolled] = useState(initial);
  const [anim, setAnim] = useState(false);

  const gallery = useMemo(() => {
    const imgs = [];
    if (activity.image) imgs.push(activity.image);
    if (Array.isArray(activity.gallery)) imgs.push(...activity.gallery);
    // si no hay 2+, duplica la principal para que el swipe funcione
    if (imgs.length === 1) imgs.push(imgs[0]);
    if (imgs.length === 0) imgs.push("https://picsum.photos/seed/fallback/800/600");
    return imgs;
  }, [activity]);

  useEffect(() => {
    const update = () => setUnread(getUnreadCount());
    update(); // inicial

    const onNotify = (e) => setUnread(e.detail?.unread ?? getUnreadCount());
    window.addEventListener("gc:notify", onNotify);
    window.addEventListener("storage", update);
    window.addEventListener("focus", update);

    return () => {
      window.removeEventListener("gc:notify", onNotify);
      window.removeEventListener("storage", update);
      window.removeEventListener("focus", update);
    };
  }, []);

  return (
    <div className="wd-wrap">
      {/* Header */}
      <header className="wd-header">
        <button className="wd-back" aria-label="Volver" onClick={() => nav(-1)}>
          <Icon name="arrowLeft" />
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


      {/* Contenido */}
      <main id="main" className="wd-main">
        <h1 className="wd-title h1-responsive">{activity.title}</h1>

        {/* barra gruesa */}
        <div className="wd-bar-lg" />

        {/* Galería con swipe */}
        <GalleryCarousel images={gallery} />

        {/* descripción */}
        <p className="wd-desc">
          {activity.desc || "Un espacio guiado, destinado al adulto mayor."}
        </p>

        {/* CTA */}
        <button
          type="button"
          className={`btn wd-cta ${enrolled ? "wd-cta-ok" : "btn-primary"} ${anim ? "wd-cta-bounce" : ""}`}
          onClick={() => {
            const now = toggleEnroll(activity.id);
            setEnrolled(now);
            setAnim(true);
            setTimeout(() => setAnim(false), 450);

            if (now) {
              pushNotification({
                title: `Asistencia registrada: ${activity.title}`,
                image: activity.image || (Array.isArray(activity.gallery) ? activity.gallery[0] : "")
              });
              toast.success("Asistencia registrada");
            } else {
              pushNotification({
                title: `Has cancelado tu asistencia: ${activity.title}`,
                image: activity.image || ""
              });
              toast.info("Asistencia cancelada");
            }
          }}
        >
          {enrolled ? "✓ Asistencia registrada" : "Registrar Asistencia"}
        </button>
      </main>

      <BottomNav />
    </div>
  );
}
