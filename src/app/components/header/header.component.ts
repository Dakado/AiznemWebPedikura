import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html'
})
export class HeaderComponent implements OnInit {
  currentUrl = '';

  constructor(private readonly router: Router) {}

  ngOnInit() {
    this.currentUrl = this.router.url;

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.urlAfterRedirects;
      }
    });
  }

  isSalonActive(): boolean {
    return this.currentUrl.startsWith('/fotogalerie') && !this.currentUrl.includes('#ukazky-me-prace');
  }

  isReferenceActive(): boolean {
    return this.currentUrl.includes('/fotogalerie#ukazky-me-prace');
  }
}
