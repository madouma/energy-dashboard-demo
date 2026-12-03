import { Injectable, signal, computed, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

export interface ZoneReading {
  name: string;
  kw: number;
  share: number;
  status: 'normal' | 'high' | 'low';
}
export interface Tick {
  time: string;
  consumption: number;
  solar: number;
  grid: number;
}

@Injectable({ providedIn: 'root' })
export class EnergyStreamService implements OnDestroy {
  private sub?: Subscription;
  private t = 0;
  readonly running = signal(true);
  readonly history = signal<Tick[]>([]);
  readonly zones = signal<ZoneReading[]>([]);
  readonly latest = computed(
    () => this.history().at(-1) ?? { time: '--:--:--', consumption: 0, solar: 0, grid: 0 },
  );
  readonly avgConsumption = computed(() => {
    const h = this.history();
    if (!h.length) return 0;
    return h.reduce((s, x) => s + x.consumption, 0) / h.length;
  });
  readonly peak = computed(() => Math.max(0, ...this.history().map((x) => x.consumption)));
  readonly solarShare = computed(() => {
    const l = this.latest();
    return l.consumption ? Math.round((l.solar / l.consumption) * 100) : 0;
  });
  readonly estCostPerHour = computed(() => +(this.latest().grid * 0.14).toFixed(2));

  constructor() {
    this.start();
    this.pushTick();
  }

  private wave(base: number, amp: number, noise: number) {
    this.t += 0.35;
    return +(base + Math.sin(this.t) * amp + (Math.random() - 0.5) * noise).toFixed(1);
  }
  private pushTick() {
    const consumption = Math.max(120, this.wave(428, 62, 28));
    const solar = Math.max(0, this.wave(118, 48, 18));
    const grid = Math.max(0, +(consumption - solar).toFixed(1));
    const time = new Date().toLocaleTimeString('en-GB');
    this.history.update((h) => [...h.slice(-29), { time, consumption, solar, grid }]);
    const names: Array<[string, number]> = [
      ['Production Line A', 0.34],
      ['HVAC', 0.27],
      ['Production Line B', 0.18],
      ['Lighting', 0.09],
      ['Office & IT', 0.07],
      ['Warehouse', 0.05],
    ];
    this.zones.set(
      names.map(([name, f]) => {
        const kw = +(consumption * f * (0.92 + Math.random() * 0.16)).toFixed(1);
        return {
          name,
          kw,
          share: Math.round(f * 100),
          status:
            kw > consumption * f * 1.08 ? 'high' : kw < consumption * f * 0.9 ? 'low' : 'normal',
        } as ZoneReading;
      }),
    );
  }
  start() {
    if (this.sub) return;
    this.running.set(true);
    this.sub = interval(2000).subscribe(() => this.pushTick());
  }
  pause() {
    this.sub?.unsubscribe();
    this.sub = undefined;
    this.running.set(false);
  }
  toggle() {
    this.running() ? this.pause() : this.start();
  }
  ngOnDestroy() {
    this.pause();
  }
}
