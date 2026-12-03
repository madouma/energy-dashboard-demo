import { ChangeDetectionStrategy, Component, input } from '@angular/core';
@Component({
  selector: 'app-kpi-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<article class="card">
    <p class="label">{{ label() }}</p>
    <p class="value">
      {{ value() }}<span class="unit">{{ unit() }}</span>
    </p>
    <p class="hint">{{ hint() }}</p>
  </article>`,
  styles: [
    `
      .card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 18px;
      }
      .label {
        margin: 0;
        color: #64748b;
        font-size: 0.78rem;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .value {
        margin: 6px 0 4px;
        font-size: 1.9rem;
        font-weight: 700;
        color: #0f172a;
      }
      .unit {
        font-size: 0.9rem;
        color: #64748b;
        margin-left: 6px;
        font-weight: 500;
      }
      .hint {
        margin: 0;
        color: #64748b;
        font-size: 0.85rem;
      }
    `,
  ],
})
export class KpiCard {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly unit = input('');
  readonly hint = input('');
}
