import {Product_type} from "./product";

export type Product = {
  p_id: number;
  name: string;
};

export type typeCategory = {
  id:number,
  categoryName: string;
  products: Product[];
};

export type GroupProductByCategoryType = {
  id: number;
  categoryName: string;
  productsWithOneCategory: Product_type[];
};