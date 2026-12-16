import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BsTone } from '../badge/badge';

/** Chargement : une boule de pâte qu'on pétrit. Immobile si l'utilisateur réduit les animations. */
@Component({
  selector: 'bs-loader',
  template: `
    <span class="ball" aria-hidden="true"></span>
    <span class="label">{{ label() }}</span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', '[attr.data-tone]': 'tone()', '[style.--bs-loader-size]': 'size()' },
  styles: `
    :host {
      --bs-loader-bg: var(--bs-mint);
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: var(--bs-space-4);
      font: 600 var(--bs-text-md) var(--bs-font-body);
      color: var(--bs-text);
    }
    :host([data-tone='peach']) { --bs-loader-bg: var(--bs-peach); }
    :host([data-tone='lilac']) { --bs-loader-bg: var(--bs-lilac); }
    :host([data-tone='butter']) { --bs-loader-bg: var(--bs-butter); }
    :host([data-tone='sky']) { --bs-loader-bg: var(--bs-sky); }
    .ball {
      width: var(--bs-loader-size);
      height: var(--bs-loader-size);
      border-radius: 50%;
      background: var(--bs-loader-bg);
      animation: knead 1.8s ease-in-out infinite;
    }
    @keyframes knead {
      0%, 100% { border-radius: 50%; transform: scale(1, 1); }
      25% { border-radius: 60% 40% 55% 45% / 45% 60% 40% 55%; transform: scale(1.15, 0.85); }
      50% { border-radius: 42% 58% 40% 60% / 58% 42% 60% 40%; transform: scale(0.88, 1.12) rotate(8deg); }
      75% { border-radius: 55% 45% 62% 38% / 40% 55% 45% 60%; transform: scale(1.08, 0.92) rotate(-6deg); }
    }
    @media (prefers-reduced-motion: reduce) { .ball { animation: none; } }
  `,
})
export class BsLoader {
  readonly label = input('On pétrit la page…');
  readonly tone = input<BsTone>('mint');
  readonly size = input('96px');
}
