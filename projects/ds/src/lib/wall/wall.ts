import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BsWallTone = 'peach' | 'mint' | 'lilac' | 'butter' | 'sky';

/**
 * Mur en pâte, comme sur le hub : un grand lien penché avec sa tranche visible.
 * Au survol, il se redresse et monte un peu.
 *
 * ```html
 * <a bsWall href="https://portfolio.bessastien.fr" tone="peach" heading="Portfolio">
 *   Mes projets, ce que j'y ai appris, mon CV.
 * </a>
 * ```
 */
@Component({
  selector: 'a[bsWall]',
  template: `
    <span class="art" aria-hidden="true"><ng-content select="[bsWallArt]" /></span>
    <span class="heading">{{ heading() }}</span>
    <span class="text"><ng-content /></span>
    @if (caption()) {
      <span class="caption">{{ caption() }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-tone]': 'tone()',
    '[style.--bs-wall-tilt]': 'tilt()',
    '[style.--bs-wall-height]': 'height()',
  },
  styles: `
    :host {
      --bs-wall-bg: var(--bs-peach);
      --bs-wall-edge: var(--bs-peach-edge);
      --bs-wall-edge-2: var(--bs-peach-edge-2);
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
      min-height: var(--bs-wall-height);
      padding: 30px;
      border-radius: var(--bs-radius-blob);
      background: var(--bs-wall-bg);
      color: var(--bs-on-pastel);
      text-decoration: none;
      transform: rotate(var(--bs-wall-tilt));
      box-shadow:
        0 8px 0 var(--bs-wall-edge),
        0 16px 0 var(--bs-wall-edge-2),
        0 22px 18px rgb(27 20 66 / 0.12);
      transition: transform 250ms ease;
    }
    :host(:hover) { transform: translateY(-10px) rotate(0deg); }
    :host(:focus-visible) { outline: 3px solid var(--bs-focus); outline-offset: 6px; }
    :host([data-tone='mint']) { --bs-wall-bg: var(--bs-mint); --bs-wall-edge: var(--bs-mint-edge); --bs-wall-edge-2: var(--bs-mint-edge-2); }
    :host([data-tone='lilac']) { --bs-wall-bg: var(--bs-lilac); --bs-wall-edge: var(--bs-lilac-edge); --bs-wall-edge-2: var(--bs-lilac-edge-2); }
    :host([data-tone='butter']) { --bs-wall-bg: var(--bs-butter); --bs-wall-edge: var(--bs-butter-edge); --bs-wall-edge-2: var(--bs-butter-edge-2); }
    :host([data-tone='sky']) { --bs-wall-bg: var(--bs-sky); --bs-wall-edge: var(--bs-sky-edge); --bs-wall-edge-2: var(--bs-sky-edge-2); }
    .art { display: flex; margin-bottom: auto; }
    .heading { font-family: var(--bs-font-display); font-size: var(--bs-wall-heading-size, 2.875rem); line-height: 1; }
    .text { font-size: var(--bs-text-md); line-height: 1.45; }
    .caption { font-size: var(--bs-text-sm); font-weight: 700; opacity: 0.75; }
    @media (prefers-reduced-motion: reduce) { :host { transition: none; } }
  `,
})
export class BsWall {
  readonly heading = input.required<string>();
  readonly tone = input<BsWallTone>('peach');
  readonly tilt = input('-2.5deg');
  /** Hauteur minimale, pour aligner des murs de tailles différentes. Taille du titre : variable CSS `--bs-wall-heading-size`. */
  readonly height = input('380px');
  /** Petite ligne en bas, par exemple l'adresse du site. */
  readonly caption = input<string>();
}
