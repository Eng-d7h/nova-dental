/** Keys the 3D tooth understands. Each value runs from 0 (off) to 1 (fully on). */
export type SceneParamKey =
  | "cav" | "clean" | "fill" | "xray" | "pulpR" | "pulpE" | "gp" | "gone"
  | "imp" | "abut" | "heal" | "cap" | "crack" | "shrink" | "gel" | "yellow" | "white";

export type SceneParams = Partial<Record<SceneParamKey, number>>;

export type TreatmentStep = {
  title: string;
  text: string;
  scene: SceneParams;
};

export type TreatmentId = "filling" | "root" | "implant" | "crown" | "white";

export type Treatment = {
  id: TreatmentId;
  name: string;
  meta: string;
  steps: TreatmentStep[];
};

export type DoctorId = "ev" | "oh" | "sl";

export type Doctor = {
  id: DoctorId;
  name: string;
  lastName: string;
  role: string;
  bio: string;
  photo: string;
  focus: string;
};

export type Review = {
  quote: string;
  initials: string;
  treatment: string;
  photo: string;
};

export type FaqItem = { question: string; answer: string };

export type BookingOptionId = TreatmentId | "check" | "unsure";

export type BookingOption = { id: BookingOptionId; name: string; duration: string };
