import { Injectable } from "@angular/core";
import { typeCategory } from "../types/category";

@Injectable({
  providedIn: "root",
})
export class Category {
  categories_test: typeCategory[] = [
    {
      id: 1,
      name: "Mac",
      products: [
        {
          id: 1,
          name: "iphone11",
        },
        {
          id: 2,
          name: "iphone12",
        },
        {
          id: 3,
          name: "iphone13",
        },
      ],
    },
    {
      id: 2,
      name: "iPad",
      products: [
        {
          id: 4,
          name: "iPad",
        },
      ],
    },
    {
      id: 3,
      name: "iPhone",
      products: [
        {
          id: 5,
          name: "MacBook Air",
        },
      ],
    },
    {
      id: 3,
      name: "Watch",
      products: [
        {
          id: 5,
          name: "MacBook Air",
        },
      ],
    },
    {
      id: 3,
      name: "Accessories",
      products: [
        {
          id: 5,
          name: "MacBook Air",
        },{
          id: 5,
          name: "MacBook Air",
        },{
          id: 5,
          name: "MacBook Air",
        },{
          id: 5,
          name: "MacBook Air",
        },{
          id: 5,
          name: "MacBook Air",
        },
      ],
    },
  ];

  public getCategories(): typeCategory[] {
    return this.categories_test;
  }
}
