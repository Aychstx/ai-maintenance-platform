import type { Backup, Invoice, Site, Ticket, UpdateTask } from '../lib/types';
import { collected, healthScore, mrr, outstanding, pkr } from '../lib/maintenance';
import { Bar, SectionTitle } from './ui';
interface P { sites: Site[]; backups: Backup[]; updates: UpdateTask[]; tickets: Ticket[]; invoices: Invoice[]; }
function Rows({ title, rows }: { title: string; rows: [string, number, string][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (<div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">{title}</h3>
    {rows.map(([label, value, display]) => <div key={label} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span>{label}</span><b>{display}</b></div><Bar value={value} max={max} /></div>)}</div>);
}
export default function AnalyticsPanel({ sites, backups, updates, tickets, invoices }: P) {
  const plans = ['Care','Growth','Business','Enterprise'].map((p) => [p, sites.filter((s) => s.plan === p).reduce((a, s) => a + s.monthlyFee, 0), pkr(sites.filter((s) => s.plan === p).reduce((a, s) => a + s.monthlyFee, 0))] as [string, number, string]);
  const status = ['Healthy','Warning','Down'].map((s) => [s, sites.filter((x) => x.status === s).length, String(sites.filter((x) => x.status === s).length)] as [string, number, string]);
  const ticketRows = ['Open','In Progress','Resolved'].map((s) => [s, tickets.filter((t) => t.status === s).length, String(tickets.filter((t) => t.status === s).length)] as [string, number, string]);
  const updateRows = ['Due','Scheduled','Completed'].map((s) => [s, updates.filter((u) => u.status === s).length, String(updates.filter((u) => u.status === s).length)] as [string, number, string]);
  return (<div><SectionTitle title="Maintenance Analytics" sub="Recurring revenue, site health, backups, updates and support load at a glance." />
    <div className="card mb-4 grid gap-3 md:grid-cols-4">
      <p>Health score<br/><b className="text-2xl">{healthScore(sites, backups, updates, tickets, invoices)}/100</b></p>
      <p>MRR / ARR<br/><b className="text-2xl">{pkr(mrr(sites))}</b><br/><span className="text-sm">{pkr(mrr(sites) * 12)} yearly</span></p>
      <p>Collected / outstanding<br/><b className="text-2xl">{pkr(collected(invoices))}</b><br/><span className="text-sm">{pkr(outstanding(invoices))} to collect</span></p>
      <p>Avg uptime / speed<br/><b className="text-2xl">{(sites.reduce((s, x) => s + x.uptime, 0) / sites.length).toFixed(2)}%</b><br/><span className="text-sm">speed {Math.round(sites.reduce((s, x) => s + x.speedScore, 0) / sites.length)}/100</span></p></div>
    <div className="grid gap-4 md:grid-cols-2">
      <Rows title="Revenue by care plan" rows={plans} /><Rows title="Websites by status" rows={status} />
      <Rows title="Tickets by status" rows={ticketRows} /><Rows title="Updates by status" rows={updateRows} /></div>
    <button className="btn-primary mt-4" onClick={() => window.print()}>Print management report</button></div>);
}
