import { Component, Input } from '@angular/core';
import AOS from 'aos';
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-card",
  imports: [RouterLink],
  templateUrl: "./card.html",
  styleUrl: "./card.css",
})
export class Card {
  ngOnInit() {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }
  @Input() name: string = "";
  @Input() price: number = 0;
  @Input() img_path: string = "";
  @Input() id: number = 0;
}
