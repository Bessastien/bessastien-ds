import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Message de retour.
 * `pill` : pilule claire avec une coche. `bubble` : bulle de dialogue penchée.
 */
@Component({
  selector: 'bs-toast',
  template: `
    @if (variant() === 'pill') {
      <span class="check" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7" /></svg>
      </span>
    }
    <span class="text">
      <span class="title">{{ title() }}</span>
      @if (detail()) {
        <span class="detail">{{ detail() }}</span>
      }
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', '[attr.data-variant]': 'variant()' },
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--bs-space-3);
      padding: 8px 22px 8px 8px;
      border: 2px solid var(--bs-line);
      border-radius: var(--bs-radius-pill);
      background: var(--bs-surface);
      color: var(--bs-text);
      font-family: var(--bs-font-body);
      box-shadow: var(--bs-shadow-soft);
    }
    .check {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--bs-mint);
      color: var(--bs-on-pastel);
    }
    .text { display: flex; flex-direction: column; }
    .title { font-weight: 700; }
    .detail { font-size: var(--bs-text-sm); color: var(--bs-text-muted); }
    :host([data-variant='bubble']) {
      padding: 14px 20px;
      border: 0;
      border-radius: 24px 24px 24px 6px;
      background: var(--bs-butter);
      color: var(--bs-on-pastel);
      box-shadow: none;
      transform: rotate(-2deg);
    }
    :host([data-variant='bubble']) .title { font-family: var(--bs-font-display); font-weight: 400; font-size: 1.25rem; }
    :host([data-variant='bubble']) .detail { color: var(--bs-on-pastel); }
  `,
})
export class BsToast {
  readonly title = input.required<string>();
  readonly detail = input<string>();
  readonly variant = input<'pill' | 'bubble'>('pill');
}
