import { AfterViewInit, Component, inject } from '@angular/core';
import { CommonModule, ViewportScroller } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-fotogalerie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fotogalerie.html',
  styleUrls: ['./fotogalerie.css']
})
export class FotogalerieComponent implements AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly viewportScroller = inject(ViewportScroller);

  galleryPairs = [
    {
      before: '/img/fotogalerie/andy_pred.jpg',
      after: '/img/fotogalerie/andy_po.jpg'
    },
    {
      before: '/img/fotogalerie/martin_pred.jpg',
      after: '/img/fotogalerie/martin_po.jpg'
    },
    {
      before: '/img/fotogalerie/noha_pred.jpg',
      after: '/img/fotogalerie/noha_po.jpg'
    }
  ];

  galleryImages: string[] = [];

  constructor() {
    for (const pair of this.galleryPairs) {
      this.galleryImages.push(pair.before);
      this.galleryImages.push(pair.after);
    }

    this.route.fragment.subscribe((fragment) => {
      this.scrollToFragment(fragment);
    });
  }

  isLightboxOpen = false;
  currentImageIndex = 0;

  openLightbox(index: number, event: Event) {
    event.preventDefault();
    this.currentImageIndex = index;
    this.isLightboxOpen = true;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeLightbox() {
    this.isLightboxOpen = false;
    document.body.style.overflow = 'auto'; // Restore background scrolling
  }

  nextImage(event: Event) {
    event.stopPropagation(); // Prevent closing when clicking the button
    this.currentImageIndex = (this.currentImageIndex + 1) % this.galleryImages.length;
  }

  prevImage(event: Event) {
    event.stopPropagation(); // Prevent closing when clicking the button
    this.currentImageIndex = (this.currentImageIndex - 1 + this.galleryImages.length) % this.galleryImages.length;
  }

  getLightboxSubtitle(): string {
    return this.currentImageIndex % 2 === 0 ? 'Před zákrokem' : 'Po zákroku';
  }

  ngAfterViewInit() {
    this.scrollToFragment(this.route.snapshot.fragment);
  }

  private scrollToFragment(fragment: string | null) {
    if (!fragment) {
      return;
    }

    setTimeout(() => {
      this.viewportScroller.scrollToAnchor(fragment);
    }, 0);
  }
}
