import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Le logo « b » en pâte. */
@Component({
  selector: 'bs-logo',
  template: '<span aria-hidden="true">b</span>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'img',
    '[attr.aria-label]': 'label()',
    '[attr.data-tone]': 'tone()',
    '[attr.data-size]': 'size()',
  },
  styles: `
    :host {
      --bs-logo-size: 56px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: var(--bs-logo-size);
      height: var(--bs-logo-size);
      padding-top: calc(var(--bs-logo-size) * 0.09);
      border-radius: 31% 36% 27% 35%;
      background: var(--bs-peach);
      color: var(--bs-on-pastel);
      font-family: var(--bs-font-display);
      font-size: calc(var(--bs-logo-size) * 0.67);
      line-height: 1;
      transform: rotate(-6deg);
      flex-shrink: 0;
    }
    :host([data-size='sm']) { --bs-logo-size: 32px; }
    :host([data-size='lg']) { --bs-logo-size: 110px; }
    :host([data-tone='lilac']) { background: var(--bs-lilac); transform: rotate(5deg); border-radius: 36% 29% 35% 27%; }
    :host([data-tone='ink']) { background: var(--bs-ink); color: var(--bs-peach); transform: rotate(-3deg); }
  `,
})
export class BsLogo {
  readonly tone = input<'peach' | 'lilac' | 'ink'>('peach');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly label = input('bessastien');
}
