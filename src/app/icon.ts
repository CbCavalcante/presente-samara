import { Component, input } from '@angular/core';

export type IconName = 'lily' | 'square' | 'saw' | 'plane' | 'staff' | 'note';

@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      @switch (name()) {
        @case ('lily') {
          <path d="M24 44V26" />
          <path d="M24 38c-5-1-9-5-10-9 5 1 9 4 10 9Z" />
          <path d="M24 26c-4-6-4-16 0-21 4 5 4 15 0 21Z" fill="currentColor" fill-opacity=".14" />
          <path d="M24 26C17 24 11 17 10 11c6 1 12 6 14 15Z" fill="currentColor" fill-opacity=".14" />
          <path d="M24 26c7-2 13-9 14-15-6 1-12 6-14 15Z" fill="currentColor" fill-opacity=".14" />
          <path d="M24 26l-3-10M24 26l3-10" />
          <circle cx="21" cy="15.5" r=".9" fill="currentColor" />
          <circle cx="27" cy="15.5" r=".9" fill="currentColor" />
        }
        @case ('square') {
          <path d="M10 6h8v26h24v8H10Z" fill="currentColor" fill-opacity=".1" />
          <path d="M18 14h-4M18 20h-4M18 26h-4M26 32v4M32 32v4M38 32v4" />
        }
        @case ('saw') {
          <path d="M6 17 36 11v11l-3 3-3-3-3 3-3-3-3 3-3-3-3 3-3-3-3 3-3-3-3 3-1-1Z" fill="currentColor" fill-opacity=".1" />
          <path d="M36 11l7-2v14l-7-1" />
          <circle cx="40" cy="15" r="1" fill="currentColor" />
        }
        @case ('plane') {
          <path d="M5 28h38v9H5Z" fill="currentColor" fill-opacity=".1" />
          <path d="M11 28v-6h19v6" />
          <path d="M31 22c0-6 8-6 8 0v6" />
          <path d="M19 37c-4 0-4 6 0 6 3 0 3-4 0-4" />
        }
        @case ('staff') {
          <path d="M24 46V16" />
          <path d="M24 16c0-9 12-9 11-1" />
          <circle cx="35" cy="14" r="2.2" fill="currentColor" fill-opacity=".14" />
          <circle cx="37.6" cy="10.6" r="1.8" fill="currentColor" fill-opacity=".14" />
          <circle cx="33" cy="9.6" r="1.8" fill="currentColor" fill-opacity=".14" />
          <path d="M24 30c-4-1-7-4-8-7 4 1 7 3 8 7ZM24 36c4-1 7-4 8-7-4 1-7 3-8 7Z" />
        }
        @case ('note') {
          <ellipse cx="17" cy="35" rx="7" ry="5" transform="rotate(-20 17 35)" fill="currentColor" fill-opacity=".14" />
          <path d="M23 33V9c7 1 10 5 10 11" />
        }
      }
    </svg>
  `,
  styles: `
    :host { display: inline-flex; width: 1em; height: 1em; flex: none; }
    svg { width: 100%; height: 100%; }
  `,
})
export class Icon {
  name = input.required<IconName>();
}