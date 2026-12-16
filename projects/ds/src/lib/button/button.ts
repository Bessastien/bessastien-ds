import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BsButtonVariant = 'primary' | 'secondary' | 'ink' | 'outline';
export type BsButtonSize = 'md' | 'sm';

/**
 * Bouton en pilule, plat, sans relief.
 * S'utilise sur un vrai `<button>` ou un `<a>` : `<button bsButton variant="primary">`.
 */
@Component({
  selector: 'button[bsButton], a[bsButton]',
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'bs-button',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
  },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--bs-space-2);
      min-height: 48px;
      padding: 0 var(--bs-space-5);
      border: 0;
      border-radius: var(--bs-radius-pill);
      font-family: var(--bs-font-body);
      font-weight: 700;
      font-size: var(--bs-text-md);
      line-height: 1;
      text-decoration: none;
      cursor: pointer;
      transition:
        transform var(--bs-duration-fast) var(--bs-ease-elastic),
        filter var(--bs-duration-fast) ease;
    }
    :host:hover { filter: brightness(1.05); }
    :host:active { transform: scale(0.96); }
    :host([data-size='sm']) { min-height: 40px; padding: 0 var(--bs-space-4); font-size: var(--bs-text-sm); }
    :host([data-variant='primary']) { background: var(--bs-tomato); color: var(--bs-on-pastel); }
    :host([data-variant='secondary']) { background: var(--bs-mint); color: var(--bs-on-pastel); }
    :host([data-variant='ink']) { background: var(--bs-text); color: var(--bs-bg); }
    :host([data-variant='outline']) {
      background: transparent;
      color: var(--bs-text);
      box-shadow: inset 0 0 0 3px var(--bs-text);
    }
    :host(:disabled), :host([aria-disabled='true']) {
      background: var(--bs-surface-sunken);
      color: var(--bs-text-muted);
      box-shadow: none;
      cursor: not-allowed;
      transform: none;
      filter: none;
    }
  `,
})
export class BsButton {
  readonly variant = input<BsButtonVariant>('primary');
  readonly size = input<BsButtonSize>('md');
}
