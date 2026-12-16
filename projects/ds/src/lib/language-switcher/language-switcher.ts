import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

export interface BsLanguage {
  /** Code court affiché, par exemple « fr ». */
  code: string;
  /** Nom de la langue dans cette langue, par exemple « Français ». */
  label: string;
}

/**
 * Sélecteur de langue.
 * `underline` : codes soulignés, comme les onglets. `tilted` : badges pastel penchés avec le nom complet.
 */
@Component({
  selector: 'bs-language-switcher',
  template: `
    <div class="list" role="group" [attr.aria-label]="ariaLabel()">
      @for (lang of languages(); track lang.code; let i = $index) {
        <button
          type="button"
          class="lang"
          [class.is-current]="lang.code === current()"
          [attr.aria-pressed]="lang.code === current()"
          [attr.lang]="lang.code"
          [style.--bs-lang-tilt]="tilts[i % tilts.length]"
          [style.--bs-lang-bg]="tones[i % tones.length]"
          (click)="current.set(lang.code)"
        >
          @if (variant() === 'tilted') {
            {{ lang.label }}
          } @else {
            {{ lang.code.toUpperCase() }}<span class="sr">{{ ' ' + lang.label }}</span>
          }
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-variant]': 'variant()' },
  styles: `
    .list { display: flex; flex-wrap: wrap; gap: var(--bs-space-5); }
    .lang {
      position: relative;
      min-height: 44px;
      padding: 0 2px;
      border: 0;
      border-bottom: 4px solid transparent;
      background: transparent;
      color: var(--bs-text);
      font: 700 var(--bs-text-md) var(--bs-font-body);
      cursor: pointer;
      transition: border-color var(--bs-duration-fast) ease;
    }
    .lang.is-current { border-bottom-color: var(--bs-accent); }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    :host([data-variant='tilted']) .list { gap: var(--bs-space-2); }
    :host([data-variant='tilted']) .lang {
      min-height: 40px;
      padding: 0 var(--bs-space-4);
      border: 3px solid transparent;
      border-radius: var(--bs-radius-pill);
      background: var(--bs-lang-bg);
      color: var(--bs-on-pastel);
      font-size: var(--bs-text-sm);
      transform: rotate(var(--bs-lang-tilt));
      transition: transform var(--bs-duration-md) var(--bs-ease-elastic);
    }
    :host([data-variant='tilted']) .lang:hover { transform: rotate(0deg); }
    :host([data-variant='tilted']) .lang.is-current { border-color: var(--bs-on-pastel); }
  `,
})
export class BsLanguageSwitcher {
  readonly languages = input.required<BsLanguage[]>();
  readonly current = model.required<string>();
  readonly variant = input<'underline' | 'tilted'>('underline');
  readonly ariaLabel = input('Langue');

  protected readonly tilts = ['-3deg', '2deg', '-1.5deg', '3deg'];
  protected readonly tones = ['var(--bs-peach)', 'var(--bs-mint)', 'var(--bs-butter)', 'var(--bs-lilac)'];
}
