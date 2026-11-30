import { useEffect, useState } from "react";

/** The one-minute walkthrough, shown before sign-in: what the system does, in the farm's own data. */
export function VideoGuide({ className = "btn lg", label = "Как это работает · 1 мин" }: { className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open]);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
        {label}
      </button>
      {open && (
        <div className="vg-back" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)} role="dialog" aria-modal="true" aria-label="Видео: как работает BoviID">
          <div className="vg">
            <video src="media/boviid-1min.mp4" poster="media/boviid-1min.jpg" controls autoPlay playsInline preload="metadata" />
            <button type="button" className="vg-x" onClick={() => setOpen(false)} aria-label="Закрыть">×</button>
          </div>
        </div>
      )}
    </>
  );
}
