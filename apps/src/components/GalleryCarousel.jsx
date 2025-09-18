import { useMemo, useRef, useState, useEffect } from "react";

export default function GalleryCarousel({ images = [] }) {
  const listRef = useRef(null);
  const safe = useMemo(() => images.filter(Boolean).slice(0, 8), [images]);
  const [idx, setIdx] = useState(0);

  // sincroniza índice al hacer scroll (snap)
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setIdx(i);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  if (safe.length === 0) return null;

  return (
    <div className="car-wrap">
      <div ref={listRef} className="car-list" aria-label="Galería de imágenes" role="region">
        {safe.map((src, i) => (
          <div className="car-item skeleton" key={i}>
            <img className="fade-in" src={src} alt={`Imagen ${i + 1}`} loading="lazy" referrerPolicy="no-referrer"
                  onLoad={e => e.currentTarget.parentElement.classList.remove("skeleton")} />
          </div>
        ))}
      </div>
      <div className="car-dots">
        {safe.map((_, i) => (
          <span key={i} className={"car-dot" + (i === idx ? " is-active" : "")} />
        ))}
      </div>
    </div>
  );
}
