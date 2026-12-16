import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BsTone = 'white' | 'peach' | 'mint' | 'lilac' | 'butter' | 'sky';

/** Petite étiquette en pilule, par exemple pour une techno : `<bs-badge>Angular</bs-badge>`. */
@Component({
  selector: 'bs-badge',
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-tone]': 'tone()' },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      padding: 5px 12px;
      border-radius: var(--bs-radius-pill);
      font-family: var(--bs-font-body);
      font-weight: 600;
      font-size: var(--bs-text-xs);
      color: var(--bs-on-pastel);
      background: var(--bs-white);
      box-shadow: 0 3px 0 rgb(27 20 66 / 0.12);
    }
    :host([data-tone='peach']) { background: var(--bs-peach); }
    :host([data-tone='mint']) { background: var(--bs-mint); }
    :host([data-tone='lilac']) { background: var(--bs-lilac); }
    :host([data-tone='butter']) { background: var(--bs-butter); }
    :host([data-tone='sky']) { background: var(--bs-sky); }
  `,
})
export class BsBadge {
  readonly tone = input<BsTone>('white');
}
