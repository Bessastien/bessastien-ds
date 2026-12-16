import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

/**
 * Interrupteur élastique : la tête de la pastille part d'abord, la queue suit.
 * `<bs-switch [(checked)]="nuit">Mode nuit</bs-switch>`
 */
@Component({
  selector: 'bs-switch',
  template: `
    <button
      type="button"
      role="switch"
      class="switch"
      [attr.aria-checked]="checked()"
      [disabled]="disabled()"
      (click)="toggle()"
    >
      <span class="track" aria-hidden="true"><span class="knob"></span></span>
      <span class="label"><ng-content /></span>
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-on]': 'checked()' },
  styles: `
    :host { display: inline-block; }
    .switch {
      display: inline-flex;
      align-items: center;
      gap: var(--bs-space-3);
      min-height: 44px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--bs-text);
      font: 600 var(--bs-text-md) var(--bs-font-body);
      cursor: pointer;
    }
    .switch:disabled { cursor: not-allowed; opacity: 0.5; }
    .track {
      position: relative;
      display: block;
      flex-shrink: 0;
      width: 64px;
      height: 36px;
      border-radius: var(--bs-radius-pill);
      background: var(--bs-lilac);
      transition: background var(--bs-duration-md) ease;
    }
    .knob {
      position: absolute;
      top: 4px;
      bottom: 4px;
      left: 4px;
      right: 32px;
      border-radius: var(--bs-radius-pill);
      background: var(--bs-white);
      box-shadow: 0 3px 6px rgb(27 20 66 / 0.22);
      /* Retour vers la gauche : le bord gauche part vite, le droit suit */
      transition:
        left var(--bs-duration-fast) var(--bs-ease-elastic),
        right var(--bs-duration-md) var(--bs-ease-out) 60ms,
        background var(--bs-duration-md) ease;
    }
    :host(.is-on) .track { background: var(--bs-ink-soft); }
    :host(.is-on) .knob {
      left: 32px;
      right: 4px;
      background: var(--bs-butter);
      /* Vers la droite : le bord droit (la tête) part vite, le gauche (la queue) suit */
      transition:
        right var(--bs-duration-fast) var(--bs-ease-elastic),
        left var(--bs-duration-md) var(--bs-ease-out) 60ms,
        background var(--bs-duration-md) ease;
    }
  `,
})
export class BsSwitch {
  readonly checked = model(false);
  readonly disabled = input(false);

  toggle(): void {
    if (!this.disabled()) this.checked.update((v) => !v);
  }
}
