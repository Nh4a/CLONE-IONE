import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from "@angular/router";
import { ProductService } from "../../../services/product";

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  private route = inject(ActivatedRoute);
  constructor(public pService: ProductService ) {}

  async ngOnInit(){
    await this.pService.fetchProductById(this.route.snapshot.params['id']);
  }

}
