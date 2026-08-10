import { Component, ElementRef, Input, signal, ViewChild } from "@angular/core";
import { JsonPipe, NgOptimizedImage } from '@angular/common';
import { Category } from "../../../services/category";
import { Router, RouterLink } from "@angular/router";
import { ProductService } from "../../../services/product";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-navbar",
  imports: [JsonPipe, RouterLink, FormsModule],
  templateUrl: `./navbar.html`,
  styleUrl: "./navbar.css",
})
export class Navbar {
  @Input() imgLogo: string = "";
  @Input() appleLogo: string = "";
  @ViewChild("search") search!: ElementRef<HTMLInputElement>;
  isSearching = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);
  searchResults = signal<any[]>([]);
  searchQuery: string = "";

  constructor(
    protected cService: Category,
    protected pService: ProductService,
  ) {}

  async ngOnInit(): Promise<void> {
    await this.cService.fetchCategories();
  }

  async onSearchChange(): Promise<void> {
    const res = await this.pService.fetchProductByName(this.searchQuery);
    this.searchResults.set(res);
    console.log(this.searchResults());
  }

  toggleSearch() {
    this.isSearching.set(!this.isSearching());
    if (this.isSearching()) {
      setTimeout(() => {
        this.search?.nativeElement.focus();
      });
    }
    console.log(" this.isSearching", this.isSearching());
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.set(!this.isMobileMenuOpen());
  }

  stopProg(event: any) {
    event.stopPropagation();
  }
}
