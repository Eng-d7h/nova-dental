import type { Doctor } from "./types";

export const doctors: Doctor[] = [
  { id: "ev", name: "Dr. Elena Varga", lastName: "Varga", role: "Implants & oral surgery", bio: "Plans every implant in 3D before she places it.", photo: "/img/doc-varga.jpg", focus: "50% 18%" },
  { id: "oh", name: "Dr. Omar Haddad", lastName: "Haddad", role: "Root canal specialist", bio: "Known for making long treatments feel short.", photo: "/img/doc-haddad.jpg", focus: "50% 12%" },
  { id: "sl", name: "Dr. Sofia Lind", lastName: "Lind", role: "Cosmetic dentistry", bio: "Crowns, whitening and calm, natural results.", photo: "/img/doc-lind.jpg", focus: "50% 14%" },
];
