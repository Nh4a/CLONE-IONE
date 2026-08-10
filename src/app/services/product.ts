import { Injectable, signal } from "@angular/core";
import { GroupProductByCategoryType, Product } from "../types/category";
import axios from "axios";
import { Product_type, ProductCapacity } from "../types/product";

@Injectable({
  providedIn: "root",
})
export class ProductService {
  public product = signal<Product_type[]>([]);
  public isLoading = signal<boolean>(false);
  public error = signal<string | null>(null);

  public detailProduct = signal<Product_type>({
    id: 0,
    name: "",
    modelName: "",
    description: "",
    chipDetail: "",
    displayDetail: "",
    cameraDetail: "",
    image: "",
    categoryId: 0,
    capacities: [],
  });

  public groupProductByCate = signal<GroupProductByCategoryType>({
    id: 0,
    categoryName: "",
    productsWithOneCategory: [],
  });
  public latest = signal<Product_type[]>([]);
  public productHero = signal<string>("");
  // Same host/port pattern as CategoryService.
  private baseUrl = "http://localhost:5027/api";

  public async fetchProductById(id: number): Promise<void> {
    try {
      this.isLoading.set(true);
      this.error.set(null);
      const res = await axios.get<Product_type>(
        `${this.baseUrl + "/Product"}/${id}`,
      );
      this.detailProduct.set(res.data);
      console.log(this.detailProduct);
    } catch (err) {
      console.error("error fetch product", err);
      this.error.set("Failed to load product.");
    } finally {
      this.isLoading.set(false);
    }
  }
  public async fetchProduct(): Promise<void> {
    try {
      this.isLoading.set(true);
      this.error.set(null);
      const res = await axios.get(`${this.baseUrl + "/Product"}`);
      this.product.set(res.data);


      this.latest.set([
        this.product()[0],
        this.product()[1],
        this.product()[2],
        this.product()[3],
      ]);



    } catch (err) {
      console.error("error fetch product", err);
      this.error.set("Failed to load product.");
    } finally {
      this.isLoading.set(false);
    }
  }

  async fetchProductByCateId(catId: number): Promise<void> {
    try {
      const res = await axios.get(
        `http://localhost:5027/api/Product/GetProductByCategoryId/${catId}`,
        // {
        //   params: {id : catId},
        // }
      );
      this.groupProductByCate.set(res.data);
      this.productHero.set(res.data.productsWithOneCategory[0].image);
      console.log(
        "group : ",
        this.groupProductByCate().productsWithOneCategory,
      );
    } catch (err) {
      console.log("cat id", typeof catId);

      console.error("error fetch product", err);
    }
  }

  public async fetchProductByName(catName: string): Promise<any[]> {
    let data = [];
    try {
      const res = await axios.get(
        `http://localhost:5027/api/Product/GetByName/${catName}`,
      );
      data = res.data;
    } catch (err) {
      console.error("error fetch product", err);
    }
    return data;
  }
}
