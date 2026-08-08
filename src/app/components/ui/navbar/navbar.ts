import { Component, ElementRef, Input, signal, ViewChild } from "@angular/core";
import { NgOptimizedImage } from '@angular/common';
import { Category } from "../../../services/category";

@Component({
  selector: "app-navbar",
  imports: [],
  templateUrl: `./navbar.html`,
  styleUrl: "./navbar.css",
})
export class Navbar {
  @Input() imgLogo: string = "";
  @Input() appleLogo: string = "";
  @ViewChild("search") search!: ElementRef<HTMLInputElement>;
  isSearching = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.set(!this.isMobileMenuOpen());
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
  stopProg(event: any) {
    event.stopPropagation();
  }
  constructor(protected catService: Category) {}
}
