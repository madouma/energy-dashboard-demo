import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EnergyStreamService } from './core/energy-stream.service';
import { KpiCard } from './components/kpi-card';
import { LiveChart } from './components/live-chart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [KpiCard, LiveChart],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly stream = inject(EnergyStreamService);
}
