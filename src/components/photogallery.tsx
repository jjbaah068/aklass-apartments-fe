import { useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE } from "./reveal";
import { ALL_PHOTOS, TOTAL_PHOTOS, type Photo } from "../apartmentPhotos";

/*
  Full-screen photo gallery for the apartment page.
  - startIndex === null → opens on the grid of every photo, grouped by room
  - startIndex === n    → opens straight on photo n (index into ALL_PHOTOS)
  Give it a new `key` each time it opens so it starts on the requested view.
*/

type Props = {
  open: boolean;
  startIndex: number | null;
  onClose: () => void;
};

/* Rooms in order, each with its photos and their ALL_PHOTOS index */
const SECTIONS = ALL_PHOTOS.reduce<{ room: string; label: string; photos: (Photo & { index: number })[] }[]>(
  (acc, p, index) => {
    const last = acc[acc.length - 1];
    if (last && last.room === p.room) last.photos.push({ ...p, index });
    else acc.push({ room: p.room, label: p.roomLabel, photos: [{ ...p, index }] });
    return acc;
  },
  [],
);

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const CLOSE = "M6 6l12 12M18 6L6 18";
const LEFT = "M15 6l-6 6 6 6";
const RIGHT = "M9 6l6 6-6 6";

export default function PhotoGallery({ open, startIndex, onClose }: Props) {
  const lenis = useLenis();
  // The parent remounts this (new `key`) on every open, so these start fresh each time
  const [viewer, setViewer] = useState<number | null>(startIndex);
  // True when the viewer was opened from the grid, so Esc / back returns to the grid
  const [fromGrid, setFromGrid] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  // Lock page scroll and restore focus on close
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      root.style.overflow = prevOverflow;
      lenis?.start();
      previouslyFocused?.focus?.();
    };
  }, [open, lenis]);

  function step(delta: number) {
    setViewer((i) => (i === null ? i : (i + delta + TOTAL_PHOTOS) % TOTAL_PHOTOS));
  }

  function back() {
    if (viewer !== null && fromGrid) setViewer(null);
    else onClose();
  }

  // Keyboard: arrows move, Esc goes back / closes
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { e.preventDefault(); back(); }
      if (viewer === null) return;
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function openPhoto(index: number) {
    setFromGrid(true);
    setViewer(index);
  }

  function jumpTo(room: string) {
    const el = gridRef.current?.querySelector<HTMLElement>(`[data-room="${room}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onTouchStart(e: TouchEvent) {
    touchX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: TouchEvent) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }

  const photo = viewer === null ? null : ALL_PHOTOS[viewer];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="gallery"
          role="dialog"
          aria-modal="true"
          aria-label="Apartment photos"
          data-lenis-prevent
          className="fixed inset-0 z-[100] bg-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          {/* ---------- Grid of every photo ---------- */}
          <div ref={gridRef} className="h-full overflow-y-auto overscroll-contain">
            <header className="sticky top-0 z-10 border-b border-line bg-page/95 backdrop-blur">
              <div className="container-site flex items-center gap-4 py-3">
                <button
                  ref={viewer === null ? closeRef : undefined}
                  type="button"
                  onClick={onClose}
                  aria-label="Close photos"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-navy-900 hover:bg-stone-100"
                >
                  <Icon d={CLOSE} />
                </button>
                <p className="font-display text-[20px] font-semibold text-navy-900">
                  All photos <span className="text-small font-medium tabular-nums text-ink-muted">· {TOTAL_PHOTOS}</span>
                </p>
              </div>
              <nav aria-label="Jump to room" className="container-site -mt-1 pb-3">
                <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
                  {SECTIONS.map((s) => (
                    <li key={s.room} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => jumpTo(s.room)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-slate-300 bg-surface px-3.5 text-small font-semibold text-navy-900 hover:border-navy-900"
                      >
                        {s.label}
                        <span className="text-[12px] tabular-nums text-slate-600">{s.photos.length}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </header>

            <div className="container-site flex flex-col gap-12 py-8 md:py-10">
              {SECTIONS.map((s) => (
                <section key={s.room} data-room={s.room} className="scroll-mt-32" aria-label={s.label}>
                  <h2 className="text-h3 text-navy-900">{s.label}</h2>
                  <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
                    {s.photos.map((p) => (
                      <li key={p.src}>
                        <button
                          type="button"
                          onClick={() => openPhoto(p.index)}
                          aria-label={`Open photo: ${p.alt}`}
                          className="group block w-full overflow-hidden rounded-[8px] bg-slate-200"
                        >
                          <img
                            src={p.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.03]"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          {/* ---------- Single-photo viewer ---------- */}
          <AnimatePresence>
            {photo && viewer !== null && (
              <motion.div
                key="viewer"
                className="fixed inset-0 z-20 flex flex-col bg-navy-950 text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <div className="flex items-center justify-between gap-4 px-3 py-3 sm:px-5">
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={back}
                    aria-label={fromGrid ? "Back to all photos" : "Close photo"}
                    className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10"
                  >
                    <Icon d={fromGrid ? LEFT : CLOSE} />
                  </button>
                  <span aria-live="polite" className="text-small font-semibold tabular-nums">
                    {viewer + 1} / {TOTAL_PHOTOS}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setFromGrid(true); setViewer(null); }}
                    className="inline-flex min-h-11 items-center rounded-pill px-3 text-small font-semibold hover:bg-white/10"
                  >
                    All photos
                  </button>
                </div>

                <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={photo.src}
                      src={photo.src}
                      alt={photo.alt}
                      decoding="async"
                      className="max-h-full max-w-full select-none object-contain"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      draggable={false}
                    />
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-raised hover:bg-white sm:flex"
                  >
                    <Icon d={LEFT} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-raised hover:bg-white sm:flex"
                  >
                    <Icon d={RIGHT} />
                  </button>
                </div>

                <div className="px-4 pb-5 pt-3 text-center">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-400">{photo.roomLabel}</p>
                  <p className="mx-auto mt-1 max-w-[40rem] text-small text-white/85">{photo.alt}</p>
                </div>

                {/* Preload neighbours so next / previous feel instant */}
                <div className="hidden" aria-hidden="true">
                  <img src={ALL_PHOTOS[(viewer + 1) % TOTAL_PHOTOS].src} alt="" />
                  <img src={ALL_PHOTOS[(viewer - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS].src} alt="" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
