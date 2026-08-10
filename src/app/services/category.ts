import { Injectable, signal } from "@angular/core";
import { typeCategory } from "../types/category";
import axios from "axios";

@Injectable({
  providedIn: "root",
})
export class Category {
  // categories_test: typeCategory[] = [
  //   {
  //     id: 1,
  //     name: "Mac",
  //     products: [
  //       {
  //         id: 1,
  //         name: "iphone11",
  //       },
  //       {
  //         id: 2,
  //         name: "iphone12",
  //       },
  //       {
  //         id: 3,
  //         name: "iphone13",
  //       },
  //     ],
  //   },
  //   {
  //     id: 2,
  //     name: "iPad",
  //     products: [
  //       {
  //         id: 4,
  //         name: "iPad",
  //       },
  //     ],
  //   },
  //   {
  //     id: 3,
  //     name: "iPhone",
  //     products: [
  //       {
  //         id: 5,
  //         name: "MacBook Air",
  //       },
  //     ],
  //   },
  //   {
  //     id: 3,
  //     name: "Watch",
  //     products: [
  //       {
  //         id: 5,
  //         name: "MacBook Air",
  //       },
  //     ],
  //   },
  //   {
  //     id: 3,
  //     name: "Accessories",
  //     products: [
  //       {
  //         id: 5,
  //         name: "MacBook Air",
  //       },{
  //         id: 5,
  //         name: "MacBook Air",
  //       },{
  //         id: 5,
  //         name: "MacBook Air",
  //       },{
  //         id: 5,
  //         name: "MacBook Air",
  //       },{
  //         id: 5,
  //         name: "MacBook Air",
  //       },
  //     ],
  //   },
  // ];

  public categories = signal<typeCategory[]>([]);
  public isLoadCategories = signal<boolean>(false);
  private url: string =
    "http://localhost:5027/api/Category/AllCategoryWithProduct";

  public async fetchCategories(): Promise<void> {
    try {
      this.isLoadCategories.set(true);
      const res = await axios.get(this.url);
      this.categories.set(res.data);
      console.log(this.categories());
    } catch (err) {
      console.error("error fetch category", err);
    } finally {
      this.isLoadCategories.set(false);
    }
  }

  public getCategories(): typeCategory[] {
    return this.categories();
  }
}
