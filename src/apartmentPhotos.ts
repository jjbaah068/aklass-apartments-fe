import { ROOMS, type RoomKey } from "./roomsdata";

import livingMain from "./assets/images/livingroom-main-2.webp";
import exterior3 from "./assets/images/exterior-3.webp";
import bedroomDouble2 from "./assets/images/bedroom-double-2.webp";
import kitchen1 from "./assets/images/kitchen-1.webp";
import garden1 from "./assets/images/garden-1.webp";
import bedroomTwinGrey4 from "./assets/images/bedroom-twin-grey-4.webp";
import hallway1 from "./assets/images/hallway-1.webp";
import livingSecond1 from "./assets/images/livingroom-second-1.webp";
import bathroom2 from "./assets/images/bathroom-2.webp";

export type { RoomKey };

export type Photo = {
  src: string;
  alt: string;
  room: RoomKey;
  /** Room tab label, e.g. "Bedrooms" */
  roomLabel: string;
};

/** Every photo on the site, in room order. The gallery and lightbox use this list. */
export const ALL_PHOTOS: Photo[] = ROOMS.flatMap((r) =>
  r.photos.map((p) => ({ ...p, room: r.key, roomLabel: r.tab })),
);

export const TOTAL_PHOTOS = ALL_PHOTOS.length;

/*
  Photos shown in the apartment hero mosaic, in order.
  The first is the large tile. Every one must also be in roomsdata.ts.
*/
const HERO_SRCS = [
  livingMain,
  exterior3,
  bedroomDouble2,
  kitchen1,
  garden1,
  bedroomTwinGrey4,
  hallway1,
  livingSecond1,
  bathroom2,
];

/** Hero photos, each with its position in ALL_PHOTOS so a click opens the right one. */
export const HERO_PHOTOS = HERO_SRCS.map((src) => {
  const index = ALL_PHOTOS.findIndex((p) => p.src === src);
  if (index === -1) throw new Error(`Hero photo is missing from roomsdata.ts: ${src}`);
  return { ...ALL_PHOTOS[index], index };
});
