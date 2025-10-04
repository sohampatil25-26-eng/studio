export type ScentNoteType = "top" | "middle" | "base";

export const scentFamiliesList = ["Floral", "Woody", "Citrus", "Oriental", "Spicy", "Fruity", "Aquatic", "Green"] as const;
export type ScentFamily = typeof scentFamiliesList[number];

export interface Scent {
  id: string;
  name: string;
  type: ScentNoteType;
  family: ScentFamily;
  description: string;
}

export interface BlendIngredient extends Scent {
  concentration: number;
}

export interface PerfumeBlend {
  name: string;
  top: BlendIngredient[];
  middle: BlendIngredient[];
  base: BlendIngredient[];
}
