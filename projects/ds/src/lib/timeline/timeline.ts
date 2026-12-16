import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BsTone } from '../badge/badge';

export interface BsTimelineItem {
  /** Par exemple « 2025 » ou « Été 2024 ». */
  period: string;
  title: string;
  place?: string;
  detail?: string;
  tone?: BsTone;
}

/**
 * Parcours : une ligne de pâte et des pastilles.
 * `quiet` donne une version compacte et discrète, pour les expériences à garder sans les mettre en avant.
 */
@Component({
  selector: 'bs-timeline',
  template: `
    <ol class="list">
      @for (item of items(); track $index) {
        <li class="item" [attr.data-tone]="item.tone ?? 'peach'">
          <span class="dot" aria-hidden="true"></span>
          <span class="period">{{ item.period }}</span>
          <span class="title">{{ item.title }}</span>
          @if (item.place) {
            <span class="place">{{ item.place }}</span>
          }
          @if (item.detail && !quiet()) {
            <span class="detail">{{ item.detail }}</span>
          }
        </li>
      }
    </ol>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-quiet]': 'quiet()' },
  styles: `
    :host { display: block; font-family: var(--bs-font-body); color: var(--bs-text); }
    .list { position: relative; margin: 0; padding: 0 0 0 40px; list-style: none; display: flex; flex-direction: column; gap: var(--bs-space-6); }
    .list::before {
      content: '';
      position: absolute;
      left: 11px;
      top: 10px;
      bottom: 10px;
      width: 6px;
      border-radius: 3px;
      background: var(--bs-lilac);
    }
    .item { position: relative; display: flex; flex-direction: column; gap: 2px; }
    .dot {
      position: absolute;
      left: -40px;
      top: 2px;
      width: 28px;
      height: 28px;
      border-radius: 50% 46% 52% 48%;
      background: var(--bs-peach);
      box-shadow: 0 0 0 5px var(--bs-bg);
    }
    .item[data-tone='mint'] .dot { background: var(--bs-mint); }
    .item[data-tone='lilac'] .dot { background: var(--bs-lilac-edge-2); }
    .item[data-tone='butter'] .dot { background: var(--bs-butter); }
    .item[data-tone='sky'] .dot { background: var(--bs-sky); }
    .item[data-tone='white'] .dot { background: var(--bs-surface); box-shadow: 0 0 0 5px var(--bs-bg), inset 0 0 0 3px var(--bs-lilac); }
    .period { font-weight: 700; font-size: var(--bs-text-sm); color: var(--bs-text-muted); }
    .title { font-family: var(--bs-font-display); font-size: 1.5rem; line-height: 1.15; }
    .place { font-weight: 600; }
    .detail { margin-top: 4px; max-width: 60ch; line-height: 1.5; }
    :host(.is-quiet) .list { gap: var(--bs-space-3); padding-left: 30px; }
    :host(.is-quiet) .list::before { left: 7px; width: 4px; }
    :host(.is-quiet) .dot { left: -30px; top: 4px; width: 18px; height: 18px; }
    :host(.is-quiet) .item { flex-direction: row; flex-wrap: wrap; gap: 0 var(--bs-space-2); align-items: baseline; }
    :host(.is-quiet) .title { font-family: var(--bs-font-body); font-weight: 600; font-size: var(--bs-text-md); }
    :host(.is-quiet) .place, :host(.is-quiet) .period { font-weight: 400; color: var(--bs-text-muted); }
  `,
})
export class BsTimeline {
  readonly items = input.required<BsTimelineItem[]>();
  readonly quiet = input(false);
}
