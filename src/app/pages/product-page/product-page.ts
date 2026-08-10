import { Component, OnInit } from "@angular/core";
import { register } from "swiper/element/bundle";
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import AOS from "aos";
import { ProductService } from "../../services/product";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { standardSchemaError } from "@angular/forms/signals";
// import { GetSmallestPricePipe } from "../../pipes/get-smallest-price-pipe";
register()
@Component({
  selector: "app-product-page",
  // imports: [GetSmallestPricePipe],
  templateUrl: "./product-page.html",
  styleUrl: "./product-page.css",
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [RouterLink],
})
export class ProductPage implements OnInit {
  constructor(
    protected pService: ProductService,
    private route: ActivatedRoute,
  ) {}
  async ngOnInit() {
    await this.pService.fetchProductByCateId(
      this.route.snapshot.params["cate-id"],
    );
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }

  protected readonly JSON = JSON;
  protected readonly standardSchemaError = standardSchemaError;
  protected readonly stop = stop;
}
