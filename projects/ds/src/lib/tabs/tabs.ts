import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  viewChildren,
} from '@angular/core';

export interface BsTab {
  id: string;
  label: string;
}

/**
 * Onglets ou filtres. `pill` : pastille blanche qui glisse sur fond lilas. `underline` : trait corail.
 * Les flèches, Début et Fin déplacent la sélection, comme le veut le motif ARIA des onglets.
 */
@Component({
  selector: 'bs-tabs',
  template: `
    <div class="list" role="tablist" [attr.aria-label]="ariaLabel()" (keydown)="onKey($event)">
      @for (tab of tabs(); track tab.id) {
        <button
          #tabButton
          type="button"
          role="tab"
          class="tab"
          [id]="'bs-tab-' + tab.id"
          [attr.aria-selected]="tab.id === selected()"
          [attr.aria-controls]="controls() ? controls() + '-' + tab.id : null"
          [tabIndex]="tab.id === selected() ? 0 : -1"
          (click)="selected.set(tab.id)"
        >
          {{ tab.label }}
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-variant]': 'variant()' },
  styles: `
    :host { display: block; }
    .list {
      display: flex;
      gap: 4px;
      padding: 6px;
      border-radius: var(--bs-radius-md);
      background: var(--bs-lilac);
    }
    .tab {
      flex: 1;
      min-width: 84px;
      min-height: 44px;
      padding: 0 var(--bs-space-4);
      border: 0;
      border-radius: 15px;
      background: transparent;
      color: var(--bs-on-pastel);
      font: 700 var(--bs-text-sm) var(--bs-font-body);
      cursor: pointer;
      transition: background var(--bs-duration-fast) ease, box-shadow var(--bs-duration-fast) ease;
    }
    .tab[aria-selected='true'] { background: var(--bs-white); box-shadow: 0 4px 10px rgb(27 20 66 / 0.12); }
    :host([data-variant='underline']) .list { gap: var(--bs-space-5); padding: 0; background: none; border-radius: 0; }
    :host([data-variant='underline']) .tab {
      flex: none;
      min-width: 0;
      padding: 0 2px;
      border-radius: 0;
      border-bottom: 4px solid transparent;
      color: var(--bs-text);
      font-size: var(--bs-text-md);
    }
    :host([data-variant='underline']) .tab[aria-selected='true'] {
      background: none;
      box-shadow: none;
      border-bottom-color: var(--bs-accent);
    }
  `,
})
export class BsTabs {
  readonly tabs = input.required<BsTab[]>();
  readonly selected = model.required<string>();
  readonly variant = input<'pill' | 'underline'>('pill');
  readonly ariaLabel = input.required<string>();
  /** Préfixe des id des panneaux : le panneau de l'onglet « web » aura l'id `<controls>-web`. */
  readonly controls = input<string>();

  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  protected onKey(event: KeyboardEvent): void {
    const list = this.tabs();
    const current = list.findIndex((t) => t.id === this.selected());
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (current + 1) % list.length;
        break;
      case 'ArrowLeft':
        next = (current - 1 + list.length) % list.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = list.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.selected.set(list[next].id);
    this.buttons()[next]?.nativeElement.focus();
  }
}
