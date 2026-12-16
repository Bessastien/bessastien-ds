import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';

/**
 * Panneau qui monte du bas de l'écran (message M5), pour le mobile.
 * Construit sur `<dialog>` : Échap le ferme, le focus reste dedans, le fond est inerte.
 */
@Component({
  selector: 'bs-sheet',
  template: `
    <dialog #dialog class="sheet" [attr.aria-labelledby]="titleId" (close)="open.set(false)" (click)="onBackdrop($event)">
      <span class="grip" aria-hidden="true"></span>
      <h2 class="title" [id]="titleId">{{ title() }}</h2>
      <ng-content />
    </dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .sheet {
      box-sizing: border-box;
      width: 100%;
      max-width: 560px;
      max-height: 85vh;
      margin: auto auto 0;
      padding: 12px 24px 28px;
      border: 0;
      border-radius: 30px 30px 0 0;
      background: var(--bs-lilac);
      color: var(--bs-on-pastel);
      font-family: var(--bs-font-body);
    }
    .sheet[open] { display: flex; flex-direction: column; align-items: center; gap: 12px; animation: rise var(--bs-duration-md) var(--bs-ease-out); }
    .sheet::backdrop { background: rgb(27 20 66 / 0.35); }
    .grip { width: 44px; height: 5px; border-radius: 3px; background: rgb(27 20 66 / 0.3); }
    .title { margin: 0; font-family: var(--bs-font-display); font-weight: 400; font-size: 1.25rem; }
    @keyframes rise { from { transform: translateY(100%); } to { transform: translateY(0); } }
  `,
})
export class BsSheet {
  readonly open = model(false);
  readonly title = input.required<string>();

  protected readonly titleId = `bs-sheet-${Math.random().toString(36).slice(2, 8)}`;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.open() && !el.open) {
        if (typeof el.showModal === 'function') el.showModal();
        else el.setAttribute('open', '');
      } else if (!this.open() && el.open) {
        el.close();
      }
    });
  }

  /** Un clic sur le fond (le dialog lui-même, hors de son contenu) ferme le panneau. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.open.set(false);
  }
}
