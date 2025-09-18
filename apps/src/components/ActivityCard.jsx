// web/src/components/ActivityCard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { isEnrolled } from "../services/enrollments.js";

function Stars({ value = 0, max = 5 }) {
  const full = Math.max(0, Math.min(max, Math.round(value)));
  return (
    <div className="stars" aria-label={`Calificación ${value} de ${max}`} style={{ color: '#7d7dff' }}>
      {Array.from({ length: max }).map((_, i) =>
        i < full
          ? <Icon key={i} name="starFill" size={18} />
          : <Icon key={i} name="star" size={18} style={{ opacity: .45 }} />
      )}
    </div>
  );
}

export default function ActivityCard({ activity }) {
  const { id, title, image, rating = 0 } = activity;
  const [enrolled, setEnrolled] = useState(isEnrolled(id));

  useEffect(() => {
    const onChange = () => setEnrolled(isEnrolled(id));
    window.addEventListener("gc:enroll", onChange);
    window.addEventListener("focus", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("gc:enroll", onChange);
      window.removeEventListener("focus", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [id]);

  return (
    <article className="gc-card">
      <Link className="gc-media" to={`/workshops/${id}`} aria-label={`Ver ${title}`}>
        {image
          ? <img className="fade-in" src={image} alt={title} loading="lazy" referrerPolicy="no-referrer" />
          : <div className="gc-media-ph"><Icon name="image" size={28} /></div>}
      </Link>

      <div className="gc-info">
        <div className="gc-title-pill" title={title}>{title}</div>
        <div className="gc-meter" />
        <Stars value={rating} />
      </div>

      <Link
        className={`gc-plus ${enrolled ? "enrolled" : ""}`}
        pressable
        to={`/workshops/${id}`}
        aria-label={enrolled ? "Ver detalle (inscrito)" : "Abrir detalle"}
      >
        <Icon name={enrolled ? "check" : "plus"} />
      </Link>
    </article>
  );
}
