# Real-time Energy Dashboard — Angular Demo

**Live demo:** https://madouma.github.io/energy-dashboard-demo/
**Author:** Mamadou Diop — Senior Frontend Engineer (Angular / TypeScript, ~10 years)

A real-time energy dashboard built with **Angular 20**, **signals**, **computed state** and **RxJS** streaming. It shows the pattern behind enterprise operations dashboards: KPI cards, a live chart, and a zone-by-zone breakdown that update every 2 seconds.

> All data is **simulated in the browser** for demonstration. No real facility, employer or client data is used.

## What it demonstrates
- Signals & computed state — KPIs (peak, average, solar share, estimated cost) are derived, not manually synced
- RxJS streaming — an interval feed drives the UI; pause / resume is clean subscription control
- Modern Angular — standalone components, OnPush change detection, new `@for` control flow, typed signal inputs
- Enterprise layout — KPI cards, live chart and a zone table, reusable across ops / monitoring products

## Run locally
```bash
npm install
npm start   # http://localhost:4200
npm run build
```

## Structure
- `src/app/core/energy-stream.service.ts` — simulated RxJS feed + signal state
- `src/app/components/live-chart.ts` — SVG live chart (no chart library needed)
- `src/app/components/kpi-card.ts` — reusable KPI card
- `src/app/app.ts` / `app.html` / `app.scss` — dashboard shell

## Case study
See [CASE-STUDY.md](./CASE-STUDY.md) for an anonymized enterprise case study.
