import { useId, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, EASE } from "./reveal";
import { ROOMS, type RoomKey } from "../roomsdata";
import { ALL_PHOTOS } from "../apartmentPhotos";
import PhotoGallery from "./photogallery";

/* How many photos a room shows before "Show all" */
const PREVIEW_COUNT = 6;

/* Position of a photo in ALL_PHOTOS, so the full-screen viewer opens on it */
const INDEX_BY_SRC = new Map(ALL_PHOTOS.map((p, i) => [p.src, i]));

function ExpandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

export default function RoomExplorer() {
  const id = useId();
  const [roomIndex, setRoomIndex] = useState(0);
  // Rooms the visitor has expanded with "Show all"
  const [expanded, setExpanded] = useState<Set<RoomKey>>(() => new Set());
  // Full-screen viewer (new key on every open so it starts on the clicked photo)
  const [viewer, setViewer] = useState({ open: false, start: 0, key: 0 });

  const room = ROOMS[roomIndex];
  if (!room) return null; // no photos added yet

  const count = room.photos.length;
  const showAll = expanded.has(room.key) || count <= PREVIEW_COUNT;
  const visible = showAll ? room.photos : room.photos.slice(0, PREVIEW_COUNT);
  // First photo spans the full width; the rest sit two-up underneath (one-up on phones)
  const columns = count <= 2 ? "columns-1" : "columns-1 sm:columns-2";

  function openPhoto(src: string) {
    setViewer((v) => ({ open: true, start: INDEX_BY_SRC.get(src) ?? 0, key: v.key + 1 }));
  }

  /* Arrow keys move between tabs (standard tab pattern) */
  function onTabsKey(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (roomIndex + (e.key === "ArrowRight" ? 1 : -1) + ROOMS.length) % ROOMS.length;
    setRoomIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section id="rooms" aria-labelledby={`${id}-title`} className="scroll-mt-32">
      <Reveal>
        <p className="eyebrow">Room by room</p>
        <h2 id={`${id}-title`} className="mt-2 text-h2 md:text-[42px] md:leading-[1.1]">
          Take a look around
        </h2>
        <p className="mt-3 text-body text-ink-muted">Tap any photo to see it full size.</p>
      </Reveal>

      {/* Room tabs */}
      <Reveal delay={0.08}>
        <div
          role="tablist"
          aria-label="Rooms"
          onKeyDown={onTabsKey}
          className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {ROOMS.map((r, i) => {
            const selected = i === roomIndex;
            return (
              <button
                key={r.key}
                id={`${id}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setRoomIndex(i)}
                className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border-[1.5px] px-4 text-small font-semibold transition-colors ${
                  selected ? "border-navy-900 text-white" : "border-slate-300 bg-surface text-navy-900 hover:border-navy-900"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`${id}-tab-pill`}
                    className="absolute inset-0 rounded-pill bg-navy-900"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <span className="relative">{r.tab}</span>
                <span className={`relative text-[12px] tabular-nums ${selected ? "text-navy-200" : "text-slate-600"}`}>
                  {r.photos.length}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Panel */}
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${roomIndex}`} className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={room.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {/* Room text */}
            <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-10">
              <div>
                <h3 className="text-h3">{room.title}</h3>
                <p className="mt-2 text-body text-ink-muted">{room.body}</p>
              </div>
              {room.features.length > 0 && (
                <ul className="flex flex-wrap content-start gap-2">
                  {room.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 text-small font-medium text-navy-900"
                    >
                      <svg viewBox="0 0 24 24" className="amenity-icon size-4 text-gold-600" aria-hidden="true">
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Photos: whole pictures (never cropped). Large lead photo, then masonry columns */}
            <ul className={`mt-6 gap-3 ${columns}`} aria-label={`${room.title} photos`}>
              {visible.map((p, i) => (
                <li key={p.src} className={`mb-3 break-inside-avoid ${i === 0 ? "[column-span:all]" : ""}`}>
                  <button
                    type="button"
                    onClick={() => openPhoto(p.src)}
                    aria-label={`View full size: ${p.alt}`}
                    className="group relative block w-full overflow-hidden rounded-[10px] bg-slate-100"
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className={`block transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.03] ${
                        i === 0 ? "mx-auto h-auto max-h-[70vh] w-auto max-w-full" : "h-auto w-full"
                      }`}
                    />
                    <span className="absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/15" />
                    <span className="absolute right-2.5 top-2.5 flex size-9 items-center justify-center rounded-full bg-white/95 text-navy-900 opacity-0 shadow-raised transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ExpandIcon />
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {!showAll && (
              <button
                type="button"
                onClick={() => setExpanded((s) => new Set(s).add(room.key))}
                className="btn btn-outline mt-2 w-full sm:w-auto"
              >
                Show all {count} photos
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <PhotoGallery
        key={viewer.key}
        open={viewer.open}
        startIndex={viewer.start}
        onClose={() => setViewer((v) => ({ ...v, open: false }))}
      />
    </section>
  );
}
