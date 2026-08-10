import { Routes } from '@angular/router';

import { HomePage } from "./pages/home-page/home-page";
import { Detail } from "./components/pages/detail/detail";

export const routes: Routes = [
  {
    path: "",
    component: HomePage,
  },
  {
    path: "product/:cate-id",
    loadComponent: () =>
      import("./pages/product-page/product-page").then((m) => m.ProductPage),
  },
  {
    path: "product-detail/:id",
    component: Detail,
  },
];