export type ProductCapacity = {
  id: number;
  capacityGB: number;
  price: number;
  stockQuantity: number;
  productId: number;
}

export type Product_type = {
  id: number;
  name: string;
  modelName: string;
  description: string;
  chipDetail: string;
  displayDetail: string;
  cameraDetail: string;
  image: string;
  categoryId: number;
  capacities: ProductCapacity[];
}
