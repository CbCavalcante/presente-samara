import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

/** Um único observador compartilhado por todos os elementos. */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
  }
  return observer;
}

/**
 * Uso: <h2 reveal>, <div reveal="left" [revealDelay]="150">
 * Variantes: up (padrão), left, right, zoom, rule, fade
 */
@Directive({
  selector: '[reveal]',
  host: {
    class: 'reveal',
    '[attr.data-reveal]': 'reveal() || "up"',
    '[style.--reveal-delay]': 'revealDelay() + "ms"',
  },
})
export class Reveal implements AfterViewInit, OnDestroy {
  reveal = input<string>('up');
  revealDelay = input<number>(0);

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  ngAfterViewInit() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      this.el.classList.add('is-visible');
      return;
    }
    getObserver().observe(this.el);
  }

  ngOnDestroy() {
    observer?.unobserve(this.el);
  }
}