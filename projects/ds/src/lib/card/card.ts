import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BsTone } from '../badge/badge';

export type BsCardRelief = 'flat' | 'outline' | 'stacked';

/**
 * Carte pastel penchée, aux coins tous différents.
 * `flat` : couleur seule. `outline` : contour foncé. `stacked` : une carte d'une autre couleur derrière.
 */
@Component({
  selector: 'bs-card',
  template: `
    @if (relief() === 'stacked') {
      <span class="behind" aria-hidden="true"></span>
    }
    <div class="body"><ng-content /></div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-tone]': 'tone()',
    '[attr.data-behind]': 'behindTone()',
    '[attr.data-relief]': 'relief()',
    '[style.--bs-card-tilt]': 'tilt()',
  },
  styles: `
    :host {
      --bs-card-bg: var(--bs-peach);
      --bs-card-behind: var(--bs-mint);
      position: relative;
      z-index: 0;
      display: block;
      color: var(--bs-on-pastel);
      transform: rotate(var(--bs-card-tilt));
      transition: transform var(--bs-duration-md) var(--bs-ease-elastic);
    }
    .body {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--bs-space-3);
      padding: 22px;
      border-radius: var(--bs-radius-blob);
      background: var(--bs-card-bg);
    }
    :host([data-relief='outline']) .body { box-shadow: inset 0 0 0 3px var(--bs-on-pastel); }
    .behind {
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: var(--bs-radius-blob-alt);
      background: var(--bs-card-behind);
      transform: rotate(5deg);
    }
    :host([data-tone='mint']) { --bs-card-bg: var(--bs-mint); }
    :host([data-tone='lilac']) { --bs-card-bg: var(--bs-lilac); }
    :host([data-tone='butter']) { --bs-card-bg: var(--bs-butter); }
    :host([data-tone='sky']) { --bs-card-bg: var(--bs-sky); }
    :host([data-tone='white']) { --bs-card-bg: var(--bs-white); }
    :host([data-behind='peach']) { --bs-card-behind: var(--bs-peach); }
    :host([data-behind='lilac']) { --bs-card-behind: var(--bs-lilac); }
    :host([data-behind='butter']) { --bs-card-behind: var(--bs-butter); }
    :host([data-behind='sky']) { --bs-card-behind: var(--bs-sky); }
  `,
})
export class BsCard {
  readonly tone = input<BsTone>('peach');
  readonly behindTone = input<BsTone>('mint');
  readonly relief = input<BsCardRelief>('flat');
  /** Inclinaison CSS, par exemple « -1.5deg ». */
  readonly tilt = input('-1.5deg');
}
