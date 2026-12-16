import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Tas de briques effondré, pour la page 404 ou un état vide.
 * Les briques tombent une fois à l'arrivée, puis ne bougent plus. Purement décoratif.
 */
@Component({
  selector: 'bs-rubble',
  template: `
    @for (b of bricks; track $index) {
      <span
        class="brick"
        [style.left.px]="b.x"
        [style.bottom.px]="b.y"
        [style.width.px]="b.w"
        [style.height.px]="b.h"
        [style.borderRadius]="b.r"
        [style.--bs-brick-rot]="b.rot"
        [style.animationDelay.ms]="$index * 70"
        [class.dark]="b.dark"
      ></span>
    }
    @if (label()) {
      <span class="label">{{ label() }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host { position: relative; display: block; width: 460px; max-width: 100%; height: 300px; }
    .brick {
      position: absolute;
      background: var(--bs-peach);
      transform: rotate(var(--bs-brick-rot));
      animation: fall 700ms var(--bs-ease-out) both;
    }
    .brick.dark { background: #ffc2ad; }
    .label {
      position: absolute;
      left: 230px;
      top: 20px;
      font-family: var(--bs-font-display);
      font-size: 72px;
      color: #7b5ce0;
      transform: rotate(-8deg);
    }
    @keyframes fall {
      from { transform: translateY(-260px) rotate(0deg); opacity: 0; }
      60% { opacity: 1; }
      to { transform: translateY(0) rotate(var(--bs-brick-rot)); }
    }
    @media (prefers-reduced-motion: reduce) { .brick { animation: none; } }
  `,
})
export class BsRubble {
  /** Texte posé sur le tas, par exemple « 404 ». */
  readonly label = input<string>();

  protected readonly bricks = [
    { x: 40, y: 0, w: 200, h: 56, r: '22px 28px 18px 24px', rot: '4deg', dark: false },
    { x: 250, y: 6, w: 120, h: 70, r: '26px 18px 24px 30px', rot: '-12deg', dark: false },
    { x: 400, y: 2, w: 46, h: 46, r: '50%', rot: '0deg', dark: false },
    { x: 120, y: 52, w: 150, h: 60, r: '24px 30px 20px 26px', rot: '-7deg', dark: true },
    { x: 10, y: 70, w: 34, h: 34, r: '12px', rot: '30deg', dark: true },
    { x: 300, y: 80, w: 80, h: 80, r: '26px', rot: '22deg', dark: false },
    { x: 180, y: 120, w: 110, h: 48, r: '20px 26px 22px 18px', rot: '9deg', dark: true },
  ];
}
