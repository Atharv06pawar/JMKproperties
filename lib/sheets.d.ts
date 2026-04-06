export type SheetProperty = {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  description: string;
};

export function getProperties(): Promise<SheetProperty[]>;
