import type { Backup, Invoice, Site, Ticket, UpdateTask } from '../lib/types';
import { alerts, healthScore, mrr, pkr, riskScore } from '../lib/maintenance';
import { Badge, Bar, SectionTitle } from './ui';
interface P { sites: Site[]; backups: Backup[]; updates: UpdateTask[]; tickets: Ticket[]; invoices: Invoice[]; }
export default function OverviewPanel({ sites, backups, updates, tickets, invoices }: P) {
  const score = healthScore(sites, backups, updates, tickets, invoices);
  const list = alerts(sites, backups, updates, tickets, invoices);
  const risky = [...sites].sort((a, b) => riskScore(b) - riskScore(a)).slice(0, 4);
  return (<div>
    <SectionTitle title="Maintenance Command Centre" sub="Live health of every website, backup, update, ticket and rupee — sample data, clearly labelled." />
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card bg-[#172333] text-white"><p className="text-xs font-bold tracking-widest text-[#e8cfc0]">AI MAINTENANCE HEALTH SCORE</p>
        <p className="mt-2 text-6xl font-extrabold">{score}<span className="text-2xl text-white/60">/100</span></p>
        <div className="mt-3"><Bar value={score} max={100} /></div>
        <p className="mt-3 text-sm text-white/75">Uptime, speed, SSL, backup success, completed updates, ticket load and collections combined.</p>
        <p className="mt-2 text-sm font-bold">Monthly recurring revenue: {pkr(mrr(sites))}</p></div>
      <div className="card lg:col-span-2"><h3 className="mb-3 font-extrabold text-[#172333]">Needs attention now</h3>
        {list.length ? <ul className="space-y-2">{list.map((a) => <li key={a} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm font-semibold">{a}</li>)}</ul> : <p className="text-sm">All websites healthy.</p>}
      </div></div>
    <div className="card mt-4"><h3 className="mb-3 font-extrabold text-[#172333]">Highest-risk websites (AI risk score)</h3>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{risky.map((s) => <div key={s.id} className="rounded-2xl bg-[#f8ede5] p-4">
        <div className="flex items-start justify-between gap-2"><p className="font-bold text-[#172333]">{s.domain}</p><Badge text={s.status} /></div>
        <p className="mt-1 text-sm text-[#1d2227]/70">{s.client} • {s.plan} plan</p>
        <p className="mt-2 text-sm"><b>Risk {riskScore(s)}%</b> • {s.uptime}% uptime • speed {s.speedScore}</p>
        <div className="mt-2"><Bar value={riskScore(s)} max={100} /></div>
        <p className="mt-2 text-xs">SSL {s.sslDaysLeft} days • {s.pendingUpdates} updates pending • backup {s.lastBackup}</p>
      </div>)}</div></div>
  </div>);
}
