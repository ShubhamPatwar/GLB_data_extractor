export interface Model3D {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  images: string[];
  modelUrl: string;
  techDetails: {
    format: string;
    polyCount: string;
    textures: string;
    fileSize: string;
  };
  createdAt: string;
}

export const CATEGORIES = [
  'cars',
  'furniture',
  'characters',
  'architecture',
  'nature',
  'electronics',
  'weapons',
  'animals',
  'vehicles',
  'props',
] as const;

export type Category = typeof CATEGORIES[number];
