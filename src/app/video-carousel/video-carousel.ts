import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CONTENT } from '../content';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-video-carousel',
  imports: [Reveal],
  templateUrl: './video-carousel.html',
  styleUrl: './video-carousel.scss',
})
export class VideoCarousel {
  private sanitizer = inject(DomSanitizer);

  c = CONTENT.videos;
  active = signal(0);
  playing = signal<number | null>(null);

  /** Calculado uma vez, para o iframe não recarregar a cada atualização da tela. */
  items = this.c.items.map((v) => {
    const id = this.driveId(v.drive);
    return {
      ...v,
      embed: this.sanitizer.bypassSecurityTrustResourceUrl(`https://drive.google.com/file/d/${id}/preview`),
      thumb: `https://drive.google.com/thumbnail?id=${id}&sz=w640`,
    };
  });

  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  private raf = 0;

  private driveId(link: string): string {
    const m = link.match(/\/d\/([\w-]+)/) ?? link.match(/[?&]id=([\w-]+)/);
    return m ? m[1] : link; // aceita também só o ID
  }

  pad(n: number) {
    return n < 10 ? '0' + n : String(n);
  }

  play(i: number) {
    this.playing.set(i);
  }

  onScroll() {
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => this.sync());
  }

  go(dir: 1 | -1) {
    const next = Math.min(Math.max(this.active() + dir, 0), this.items.length - 1);
    this.scrollTo(next);
  }

  scrollTo(i: number) {
    const el = this.track().nativeElement;
    const card = el.children[i] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - this.padLeft(), behavior: 'smooth' });
  }

  private padLeft() {
    return parseFloat(getComputedStyle(this.track().nativeElement).paddingLeft) || 0;
  }

  private sync() {
    const el = this.track().nativeElement;
    const cards = Array.from(el.children) as HTMLElement[];
    const pad = this.padLeft();

    let best = 0;
    let min = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft - el.scrollLeft - pad);
      if (d < min) {
        min = d;
        best = i;
      }
    });

    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) best = cards.length - 1;

    if (best !== this.active()) {
      this.active.set(best);
      this.playing.set(null); // descarrega o vídeo anterior (para o áudio)
    }
  }
}