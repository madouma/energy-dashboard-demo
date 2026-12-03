import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Tick } from '../core/energy-stream.service';
@Component({
  selector: 'app-live-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <section class="panel">
    <header>
      <h2>Live power flow</h2>
      <p>Consumption vs solar generation — updates every 2 seconds</p>
    </header>
    <svg
      viewBox="0 0 720 220"
      role="img"
      aria-label="Live chart of consumption and solar generation"
    >
      @for (y of [40, 90, 140, 190]; track y) {
        <line x1="0" [attr.y1]="y" x2="720" [attr.y2]="y" stroke="#e2e8f0" stroke-width="1" />
      }
      <polyline
        [attr.points]="consumptionPoints()"
        fill="none"
        stroke="#0ea5e9"
        stroke-width="3"
        stroke-linejoin="round"
      />
      <polyline
        [attr.points]="solarPoints()"
        fill="none"
        stroke="#f59e0b"
        stroke-width="3"
        stroke-linejoin="round"
      />
    </svg>
    <div class="legend">
      <span><i class="dot blue"></i>Consumption</span><span><i class="dot amber"></i>Solar</span
      ><span class="muted">Last {{ ticks().length }} readings</span>
    </div>
  </section>`,
  styles: [
    `
      .panel {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 18px;
      }
      h2 {
        margin: 0 0 4px;
        font-size: 1.05rem;
      }
      p {
        margin: 0;
        color: #64748b;
        font-size: 0.88rem;
      }
      svg {
        width: 100%;
        height: auto;
        margin-top: 14px;
      }
      .legend {
        display: flex;
        gap: 18px;
        flex-wrap: wrap;
        font-size: 0.85rem;
        color: #334155;
      }
      .dot {
        display: inline-block;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        margin-right: 6px;
      }
      .blue {
        background: #0ea5e9;
      }
      .amber {
        background: #f59e0b;
      }
      .muted {
        color: #94a3b8;
      }
    `,
  ],
})
export class LiveChart {
  readonly ticks = input.required<Tick[]>();
  private points = (pick: (t: Tick) => number) =>
    computed(() => {
      const h = this.ticks();
      if (h.length < 2) return '';
      const max = Math.max(...h.map(pick), 100) * 1.15;
      return h
        .map((t, i) => `${(i / (h.length - 1)) * 720},${210 - (pick(t) / max) * 190}`)
        .join(' ');
    });
  readonly consumptionPoints = this.points((t) => t.consumption);
  readonly solarPoints = this.points((t) => t.solar);
}
