import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Effet signature : chaque lettre s'écrase comme de la pâte au survol, puis reprend sa forme.
 * Le texte reste lisible par les lecteurs d'écran (une seule étiquette, lettres masquées).
 */
@Component({
  selector: 'bs-squish-text',
  template: `
    <span class="bs-visually-hidden">{{ text() }}</span>
    <span aria-hidden="true">
      @for (word of words(); track $index; let last = $last) {
        <span class="word">
          @for (char of word; track $index) {
            <span class="char">{{ char }}</span>
          }
        </span>
        @if (!last) {
          {{ ' ' }}
        }
      }
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    :host { display: inline-block; font-family: var(--bs-font-display); }
    .bs-visually-hidden {
      position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap;
    }
    .char {
      display: inline-block;
      transition: transform 450ms var(--bs-ease-squish);
    }
    .word { display: inline-block; white-space: nowrap; }
    .char:hover { transform: scale(1.18, 0.78) translateY(0.07em); }
    @media (prefers-reduced-motion: reduce) {
      .char { transition: none; }
      .char:hover { transform: none; }
    }
  `,
})
export class BsSquishText {
  readonly text = input.required<string>();
  /** Les lettres sont groupées par mot pour ne jamais couper un mot en fin de ligne. */
  protected readonly words = computed(() =>
    this.text()
      .split(' ')
      .filter((w) => w.length > 0)
      .map((w) => Array.from(w)),
  );
}
