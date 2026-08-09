import { Injectable, signal } from "@angular/core";
import { Product } from "../types/product";
import axios from "axios";

@Injectable({
  providedIn: "root",
})
export class ProductService {
  public product = signal<Product | null>(null);
  public isLoading = signal<boolean>(false);
  public error = signal<string | null>(null);

  // Same host/port pattern as CategoryService.
  private baseUrl = "http://localhost:5027/api/Product";

  public async fetchProductById(id: number): Promise<void> {
    try {
      this.isLoading.set(true);
      this.error.set(null);
      const res = await axios.get<Product>(`${this.baseUrl}/${id}`);
      this.product.set(res.data);
    } catch (err) {
      console.error("error fetch product", err);
      this.error.set("Failed to load product.");
      this.product.set(null);
    } finally {
      this.isLoading.set(false);
    }
  }
}
