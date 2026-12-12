import type { Treatment } from "./types";

export const treatments: Treatment[] = [
  {
    id: "filling",
    name: "Filling",
    meta: "1 visit · 30–60 min",
    steps: [
      { title: "Decay found", text: "A small cavity on the surface.", scene: { cav: 1 } },
      { title: "Cleaning", text: "The decay is gently removed.", scene: { cav: 1, clean: 1 } },
      { title: "Filling", text: "Tooth-colored material fills the space.", scene: { cav: 1, clean: 1, fill: 1 } },
      { title: "Polished", text: "Smooth, and matched to your bite.", scene: { fill: 1 } },
    ],
  },
  {
    id: "root",
    name: "Root canal",
    meta: "1–2 visits · 60–90 min",
    steps: [
      { title: "Infected pulp", text: "The inner pulp is inflamed.", scene: { xray: 1, pulpR: 1 } },
      { title: "Cleaning", text: "The canals are cleaned and shaped.", scene: { xray: 1, pulpE: 1 } },
      { title: "Sealing", text: "The canals are filled and sealed.", scene: { xray: 1, pulpE: 1, gp: 1 } },
      { title: "Protected", text: "A crown keeps the tooth strong.", scene: { xray: 0.5, pulpE: 1, gp: 1, shrink: 1, cap: 1 } },
    ],
  },
  {
    id: "implant",
    name: "Implant",
    meta: "2–3 visits · over 3–6 months",
    steps: [
      { title: "Missing tooth", text: "A gap where a tooth was lost.", scene: { gone: 1, xray: 0.75 } },
      { title: "Placement", text: "A titanium post goes into the bone.", scene: { gone: 1, xray: 0.75, imp: 1 } },
      { title: "Healing", text: "The bone fuses with the post.", scene: { gone: 1, xray: 0.75, imp: 1, heal: 1 } },
      { title: "New crown", text: "A custom crown is fitted on top.", scene: { gone: 1, xray: 0.3, imp: 1, abut: 1, cap: 1 } },
    ],
  },
  {
    id: "crown",
    name: "Crown",
    meta: "2 visits · about 1 hour each",
    steps: [
      { title: "Weak tooth", text: "A crack has weakened the tooth.", scene: { crack: 1 } },
      { title: "Shaping", text: "The tooth is shaped for the crown.", scene: { crack: 1, shrink: 1 } },
      { title: "Crown fitted", text: "A custom crown protects it.", scene: { shrink: 1, cap: 1 } },
    ],
  },
  {
    id: "white",
    name: "Whitening",
    meta: "1 visit · about 1 hour",
    steps: [
      { title: "Before", text: "Natural stains dull the shade.", scene: { yellow: 1 } },
      { title: "Gel", text: "A whitening gel is applied.", scene: { yellow: 1, gel: 1 } },
      { title: "After", text: "A brighter, natural shade.", scene: { white: 1 } },
    ],
  },
];
