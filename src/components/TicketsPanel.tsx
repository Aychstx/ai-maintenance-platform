import { useState } from 'react';
import type { Ticket } from '../lib/types';
import { uid, waLink } from '../lib/maintenance';
import { Badge, SectionTitle } from './ui';
export default function TicketsPanel({ tickets, setTickets }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void }) {
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ site: '', subject: '', priority: 'Medium' as Ticket['priority'] });
  const shown = tickets.filter((t) => filter === 'All' || t.status === filter || t.priority === filter);
  const next = (t: Ticket): Ticket['status'] => t.status === 'Open' ? 'In Progress' : 'Resolved';
  return (<div><SectionTitle title="Support Tickets" sub="Client requests with priority, SLA hours and WhatsApp updates." />
    <div className="card mb-4 flex flex-wrap gap-2">{['All','Open','In Progress','Resolved','Urgent','High'].map((f) => <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn-primary' : 'btn-soft'}>{f}</button>)}
      <span className="self-center text-sm font-bold">{tickets.filter((t) => t.status !== 'Resolved').length} open tickets</span></div>
    <div className="grid gap-4 md:grid-cols-2">{shown.map((t) => <div key={t.id} className="card">
      <div className="flex items-start justify-between gap-2"><p className="font-extrabold text-[#172333]">{t.subject}</p><Badge text={t.priority} /></div>
      <p className="mt-1 text-sm text-[#1d2227]/70">{t.id} • {t.site} • {t.client}</p>
      <p className="mt-2 text-sm">Status <Badge text={t.status} /> <span className="ml-2 font-semibold">SLA {t.slaHours} hours</span></p>
      <div className="mt-3 flex flex-wrap gap-2">
        {t.status !== 'Resolved' && <button className="btn-soft" onClick={() => setTickets(tickets.map((x) => x.id === t.id ? { ...x, status: next(x) } : x))}>Move to {next(t)}</button>}
        <a className="btn-primary" target="_blank" rel="noreferrer" href={waLink(t.phone, `Assalam o Alaikum ${t.client}, update on your ticket ${t.id} (${t.subject}): status is now ${t.status}. We are on it. — Ayesha Qaisar`)}>WhatsApp update</a>
      </div></div>)}</div>
    <div className="card mt-4"><h3 className="mb-3 font-extrabold text-[#172333]">New ticket</h3><div className="grid gap-3 md:grid-cols-3">
      <input className="input" placeholder="site.example" value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} />
      <input className="input" placeholder="What does the client need?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as Ticket['priority'] })}>{['Low','Medium','High','Urgent'].map((p) => <option key={p}>{p}</option>)}</select></div>
      <button className="btn-primary mt-3" onClick={() => { if (!form.site || !form.subject) return; setTickets([{ id: 'TKT-' + uid().slice(0, 4).toUpperCase(), site: form.site, client: 'New client', phone: '923001234567', subject: form.subject, priority: form.priority, status: 'Open', slaHours: form.priority === 'Urgent' ? 2 : form.priority === 'High' ? 8 : 24 }, ...tickets]); setForm({ site: '', subject: '', priority: 'Medium' }); }}>Create ticket</button></div></div>);
}
