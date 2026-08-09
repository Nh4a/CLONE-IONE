export interface ProductCapacity {
  id: number;
  capacityGB: number;
  price: number;
  stockQuantity: number;
  productId: number;
}

export interface Product {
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
