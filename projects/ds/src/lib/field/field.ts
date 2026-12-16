import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ViewEncapsulation,
  contentChild,
  effect,
  input,
  signal,
} from '@angular/core';

let nextId = 0;

/** À poser sur le `<input>` ou `<textarea>` placé dans un `<bs-field>`. */
@Directive({
  selector: 'input[bsInput], textarea[bsInput]',
  host: {
    class: 'bs-input',
    '[id]': 'id',
    '[attr.aria-invalid]': 'invalid() || null',
    '[attr.aria-describedby]': 'describedBy()',
  },
})
export class BsInput {
  readonly id = `bs-input-${nextId++}`;
  readonly invalid = signal(false);
  readonly describedBy = signal<string | null>(null);
}

/**
 * Champ de formulaire : étiquette, aide et message d'erreur reliés au champ.
 *
 * ```html
 * <bs-field label="E-mail" [error]="erreur">
 *   <input bsInput type="email" />
 * </bs-field>
 * ```
 */
@Component({
  selector: 'bs-field',
  template: `
    <label class="bs-field-label" [attr.for]="control()?.id">{{ label() }}</label>
    <ng-content />
    @if (error()) {
      <span class="bs-field-error" [id]="messageId">{{ error() }}</span>
    } @else if (hint()) {
      <span class="bs-field-hint" [id]="messageId">{{ hint() }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'bs-field' },
  styles: `
    .bs-field { display: flex; flex-direction: column; gap: 6px; font-family: var(--bs-font-body); color: var(--bs-text); }
    .bs-field-label { font-weight: 600; font-size: var(--bs-text-sm); }
    .bs-field .bs-input {
      box-sizing: border-box;
      width: 100%;
      min-height: 50px;
      padding: 0 18px;
      border: 3px solid var(--bs-text);
      border-radius: 18px;
      background: var(--bs-bg);
      color: var(--bs-text);
      font: inherit;
      font-size: var(--bs-text-md);
      box-shadow: inset 0 4px 0 rgb(27 20 66 / 0.08);
    }
    .bs-field textarea.bs-input { min-height: 140px; padding: 14px 18px; resize: vertical; }
    .bs-field .bs-input::placeholder { color: var(--bs-text-muted); opacity: 0.8; }
    .bs-field .bs-input:focus-visible { outline: 3px solid var(--bs-accent); outline-offset: 3px; }
    .bs-field .bs-input[aria-invalid='true'] { border-color: var(--bs-danger); background: var(--bs-danger-bg); }
    .bs-field-hint { font-size: var(--bs-text-sm); color: var(--bs-text-muted); }
    .bs-field-error { font-size: var(--bs-text-sm); font-weight: 600; color: var(--bs-danger); }
  `,
})
export class BsField {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  /** Message d'erreur : quand il est rempli, le champ passe en erreur. */
  readonly error = input<string>();

  protected readonly control = contentChild(BsInput);
  protected readonly messageId = `bs-field-msg-${nextId++}`;

  constructor() {
    effect(() => {
      const control = this.control();
      if (!control) return;
      control.invalid.set(!!this.error());
      control.describedBy.set(this.error() || this.hint() ? this.messageId : null);
    });
  }
}
