/* Living rooms */
import livingMain from "./assets/images/livingroom-main.webp";
import livingSecond1 from "./assets/images/livingroom-second-1.webp";
import livingSecond2 from "./assets/images/livingroom-second-2.webp";

/* Bedrooms */
import bedroomDouble1 from "./assets/images/bedroom-double-1.webp";
import bedroomDouble2 from "./assets/images/bedroom-double-2.webp";
import bedroomDouble3 from "./assets/images/bedroom-double-3.webp";
import bedroomTwinGrey1 from "./assets/images/bedroom-twin-grey-1.webp";
import bedroomTwinGrey2 from "./assets/images/bedroom-twin-grey-2.webp";
import bedroomTwinGrey3 from "./assets/images/bedroom-twin-grey-3.webp";
import bedroomTwinGrey4 from "./assets/images/bedroom-twin-grey-4.webp";
import bedroomTwinParquet from "./assets/images/bedroom-twin-parquet.webp";
import bedroomSingle1 from "./assets/images/bedroom-single-1.webp";
import bedroomSingle2 from "./assets/images/bedroom-single-2.webp";

/* Kitchen & dining */
import kitchen1 from "./assets/images/kitchen-1.webp";
import kitchen2 from "./assets/images/kitchen-2.webp";
import kitchen3 from "./assets/images/kitchen-3.webp";
import kitchenAppliances from "./assets/images/kitchen-appliances.webp";
import dining from "./assets/images/dining.webp";
import dining2 from "./assets/images/dining-2.webp";

/* Bathrooms */
import bathroom1 from "./assets/images/bathroom-1.webp";
import bathroom2 from "./assets/images/bathroom-2.webp";
import bathroom3 from "./assets/images/bathroom-3.webp";

/* Entrance & hall */
import hallway1 from "./assets/images/hallway-1.webp";
import hallway2 from "./assets/images/hallway-2.webp";
import stairs1 from "./assets/images/stairs-1.webp";
import stairs2 from "./assets/images/stairs-2.webp";
import landing from "./assets/images/landing.webp";
import porch1 from "./assets/images/porch-1.webp";
import porch2 from "./assets/images/porch-2.webp";
import rearHallway from "./assets/images/rear-hallway.webp";

/* Garden & parking */
import exterior1 from "./assets/images/exterior-1.webp";
import exterior2 from "./assets/images/exterior-2.webp";
import exterior3 from "./assets/images/exterior-3.webp";
import exterior4 from "./assets/images/exterior-4.webp";
import garden1 from "./assets/images/garden-1.webp";
import garden2 from "./assets/images/garden-2.webp";

export type RoomKey = "living" | "bedrooms" | "kitchen" | "bathrooms" | "laundry" | "entrance" | "outside" | "details";

export type RoomPhoto = { src: string; alt: string };

export type Room = {
  key: RoomKey;
  tab: string;
  title: string;
  body: string;
  features: string[];
  photos: RoomPhoto[];
};

const ALL_ROOMS: Room[] = [
  {
    key: "living",
    tab: "Living rooms",
    title: "Two living rooms",
    body: "Two separate spaces to relax, each with its own Smart TV — so the group can spread out or come together. The main lounge has grey velvet seating and a breakfast bar by the window.",
    features: ["2 Smart TVs", "Grey velvet seating", "Breakfast bar"],
    photos: [
      { src: livingMain, alt: "Main living room with grey velvet sofa, Smart TV, electric fire and striped rug" },
      { src: livingSecond1, alt: "Bright second living room with Smart TV, window seat and garden door" },
      { src: livingSecond2, alt: "Second living room with wall-mounted Smart TV and large windows" },
    ],
  },
  {
    key: "bedrooms",
    tab: "Bedrooms",
    title: "Four private bedrooms",
    body: "Bright bedrooms with velvet headboards, crisp white bedding and storage. Every bedroom has its own desk, so working or studying is easy.",
    features: ["Desk in every bedroom", "Wardrobe storage", "Sleeps up to 7"],
    photos: [
      { src: bedroomDouble2, alt: "Double bed with grey velvet headboard and a work desk by the window" },
      { src: bedroomDouble3, alt: "Double bedroom with desk, chair and grey curtains" },
      { src: bedroomDouble1, alt: "Double bed beside mirrored wardrobes" },
      { src: bedroomTwinGrey2, alt: "Two single beds with velvet headboards and a desk between them" },
      { src: bedroomTwinGrey4, alt: "Twin room with two single beds, bedside desk and warm wall art" },
      { src: bedroomTwinGrey3, alt: "Twin beds with patterned throws and a desk between them" },
      { src: bedroomTwinGrey1, alt: "Bedroom with two beds and a grey wardrobe" },
      { src: bedroomTwinParquet, alt: "Two single beds with velvet headboards and a desk under the window" },
      { src: bedroomSingle2, alt: "Single bedroom with a desk and chair by the window" },
      { src: bedroomSingle1, alt: "Single bedroom with shelving and wardrobe" },
    ],
  },
  {
    key: "kitchen",
    tab: "Kitchen & dining",
    title: "Fully fitted kitchen",
    body: "A modern grey gloss kitchen with everything for home cooking, plus a dining and working area for meals together.",
    features: ["Oven & microwave", "Air fryer", "Fridge / freezer"],
    photos: [
      { src: kitchen1, alt: "Grey gloss kitchen with oven, hob and white metro tiles" },
      { src: kitchen2, alt: "Kitchen sink by the window with grey gloss units" },
      { src: kitchen3, alt: "Kitchen with oven, microwave and fridge freezer" },
      { src: kitchenAppliances, alt: "Air fryer, toaster and kettle on the kitchen worktop" },
      { src: dining, alt: "Breakfast bar with stools by the window" },
      { src: dining2, alt: "Dining area with breakfast bar, four stools and a chair" },
    ],
  },
  {
    key: "bathrooms",
    tab: "Bathrooms",
    title: "Two bathrooms",
    body: "Two bathrooms, each with a toilet and shower, so busy mornings run smoothly for larger groups.",
    features: ["2 showers", "2 toilets", "Marble-effect walls"],
    photos: [
      { src: bathroom1, alt: "White marble-effect bathroom with shower, basin and toilet" },
      { src: bathroom2, alt: "Shower room with ambient lighting and marble-effect walls" },
      { src: bathroom3, alt: "Shower room with heated towel rail and ambient lighting" },
    ],
  },
  {
    key: "laundry",
    tab: "Laundry",
    title: "Dedicated laundry room",
    body: "Your own laundry room with a washing machine and tumble dryer — useful on longer stays and work contracts.",
    features: ["Washing machine", "Tumble dryer"],
    photos: [], // add laundry photos here when ready
  },
  {
    key: "entrance",
    tab: "Entrance & hall",
    title: "A warm welcome",
    body: "A bright porch and entrance hall, with a gold console at the foot of the stairs leading up to the landing.",
    features: ["Private entrance", "Bright hallway"],
    photos: [
      { src: hallway1, alt: "Entrance hall with a gold console table at the foot of the stairs" },
      { src: hallway2, alt: "Hallway with gold console, mirror and stairs to the landing" },
      { src: stairs2, alt: "Carpeted staircase leading up to the first floor" },
      { src: landing, alt: "Upstairs landing with doors to the bedrooms" },
      { src: stairs1, alt: "View down the staircase to the entrance hall" },
      { src: porch1, alt: "Bright porch with front door, bench and welcome mat" },
      { src: porch2, alt: "Front porch with welcome mat and window" },
      { src: rearHallway, alt: "Rear hallway with green feature walls" },
    ],
  },
  {
    key: "outside",
    tab: "Garden & parking",
    title: "Garden & parking",
    body: "A large private back garden, plus private driveway parking for up to three cars, with external CCTV for security.",
    features: ["Large private garden", "Designated parking", "External CCTV only"],
    photos: [
      { src: exterior3, alt: "Front of the house with private driveway parking" },
      { src: exterior4, alt: "House front and driveway with porch lights" },
      { src: exterior1, alt: "Front of the house and private driveway" },
      { src: exterior2, alt: "Side path along the house" },
      { src: garden1, alt: "Large private back garden with lawn and patio paths" },
      { src: garden2, alt: "Back garden with lawn, fencing and garden room" },
    ],
  },
];

/** Rooms with at least one photo (empty rooms are hidden from the tabs). */
export const ROOMS: Room[] = ALL_ROOMS.filter((r) => r.photos.length > 0);

export const ROOM_PHOTO_COUNT = ROOMS.reduce((n, r) => n + r.photos.length, 0);