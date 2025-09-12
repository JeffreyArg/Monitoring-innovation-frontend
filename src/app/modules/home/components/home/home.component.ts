import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  @ViewChild('reveal', { static: true }) revealEl!: ElementRef<HTMLElement>;

  private dragging = false;
  private startX = 0;
  private currentX = 0;

  private handleW = 100;
  private hiddenX = 0;
  private maxOpen = 0;
  private opened = false;

  private openFraction = 0.90;
  private threshold = 0;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.recomputeBounds();
  }

  @HostListener('window:resize')
  recomputeBounds() {
    this.hiddenX = Math.max(0, window.innerWidth - this.handleW);
    this.threshold = this.hiddenX * this.openFraction;
    if (!this.opened) this.setTranslateX(this.hiddenX, true);
  }

  onPointerDown(ev: PointerEvent) {
    this.dragging = true;
    this.startX = ev.clientX;
    (ev.target as Element).setPointerCapture?.(ev.pointerId);
    this.revealEl.nativeElement.style.transition = 'none';
  }

  onPointerMove(ev: PointerEvent) {
    if (!this.dragging) return;
    this.currentX = ev.clientX;

    const dragged = Math.max(0, this.startX - this.currentX);
    const x = this.clamp(this.hiddenX - dragged, this.maxOpen, this.hiddenX);
    this.setTranslateX(x, false);
  }

  onPointerUp() {
    if (!this.dragging) return;
    this.dragging = false;
    const dragged = Math.max(0, this.startX - this.currentX);
    this.revealEl.nativeElement.style.transition = '';

    if (dragged >= this.threshold) {
      this.opened = true;
      this.setTranslateX(this.maxOpen, true);
      setTimeout(() => this.router.navigateByUrl('/vehicles'), 160);
    } else {
      this.opened = false;
      this.setTranslateX(this.hiddenX, true);
    }
  }

  openAndGo() {
    this.opened = true;
    this.setTranslateX(this.maxOpen, true);
    setTimeout(() => this.router.navigateByUrl('/vehicles'), 160);
  }
  goIfOpen() {
    if (this.opened) this.router.navigateByUrl('/vehicles');
  }

  private setTranslateX(px: number, animate = true) {
    if (!animate) this.revealEl.nativeElement.style.transition = 'none';
    this.revealEl.nativeElement.style.transform = `translateX(${px}px)`;
  }
  private clamp(v: number, min: number, max: number) { return Math.min(max, Math.max(min, v)); }
}
