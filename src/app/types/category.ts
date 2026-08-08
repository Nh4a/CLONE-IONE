export type Product = {
  id: number;
  name: string;
};

export type typeCategory = {
  id: number | string;
  name: string;
  products: Product[];
};
