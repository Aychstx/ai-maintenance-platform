import { useState } from 'react';
import type { Plan, Site } from '../lib/types';
import { pkr, riskScore, uid, waLink } from '../lib/maintenance';
import { Badge, Bar, SectionTitle } from './ui';
export default function SitesPanel({ sites, setSites }: { sites: Site[]; setSites: (s: Site[]) => void }) {
  const [q, setQ] = useState(''); const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', domain: '', client: '', phone: '', plan: 'Growth' as Plan, fee: '15000' });
  const shown = sites.filter((s) => (filter === 'All' || s.status === filter || s.plan === filter) && (s.name + s.domain + s.client).toLowerCase().includes(q.toLowerCase()));
  const add = () => { if (!form.name || !form.domain || !form.client) return;
    setSites([{ id: uid(), name: form.name, domain: form.domain, client: form.client, phone: form.phone || '923001234567', plan: form.plan, monthlyFee: Number(form.fee) || 15000, status: 'Healthy', uptime: 100, speedScore: 90, sslDaysLeft: 365, lastBackup: 'Scheduled tonight', pendingUpdates: 0 }, ...sites]);
    setForm({ name: '', domain: '', client: '', phone: '', plan: 'Growth', fee: '15000' }); };
  return (<div><SectionTitle title="Client Websites" sub="Uptime, speed, SSL, backups and pending updates for every site under care." />
    <div className="card mb-4 grid gap-3 md:grid-cols-3">
      <input className="input" placeholder="Search site, domain or client" value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)}>{['All','Healthy','Warning','Down','Care','Growth','Business','Enterprise'].map((f) => <option key={f}>{f}</option>)}</select>
      <p className="self-center text-sm font-bold">{shown.length} websites • {pkr(shown.reduce((s, x) => s + x.monthlyFee, 0))}/month</p></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{shown.map((s) => <div key={s.id} className="card">
      <div className="flex items-start justify-between gap-2"><div><p className="font-extrabold text-[#172333]">{s.name}</p><p className="text-sm text-[#1d2227]/70">{s.domain}</p></div><Badge text={s.status} /></div>
      <p className="mt-2 text-sm">{s.client} • <b>{s.plan}</b> • {pkr(s.monthlyFee)}/month</p>
      <div className="mt-3 space-y-2 text-xs font-semibold"><p>Uptime {s.uptime}%</p><Bar value={s.uptime} max={100} /><p>Speed score {s.speedScore}/100</p><Bar value={s.speedScore} max={100} /></div>
      <p className="mt-3 text-sm">SSL {s.sslDaysLeft} days left • AI risk {riskScore(s)}%<br/>Last backup: {s.lastBackup} • {s.pendingUpdates} updates pending</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-soft" onClick={() => setSites(sites.map((x) => x.id === s.id ? { ...x, status: x.status === 'Down' ? 'Healthy' : 'Down', uptime: x.status === 'Down' ? 99.9 : 97.4 } : x))}>{s.status === 'Down' ? 'Mark restored' : 'Simulate down'}</button>
        <a className="btn-primary" target="_blank" rel="noreferrer" href={waLink(s.phone, `Assalam o Alaikum ${s.client}, monthly maintenance report for ${s.domain}: uptime ${s.uptime}%, speed ${s.speedScore}/100, backups and updates under control. — Ayesha Qaisar`)}>WhatsApp report</a>
      </div></div>)}</div>
    <div className="card mt-4"><h3 className="mb-3 font-extrabold text-[#172333]">Onboard a website</h3>
      <div className="grid gap-3 md:grid-cols-3">
        <input className="input" placeholder="Business name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="domain.example" value={form.domain} onChange={(e) => setForm({ ...form, domain: e.target.value })} />
        <input className="input" placeholder="Client name" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
        <input className="input" placeholder="WhatsApp 92300..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <select className="input" value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value as Plan })}>{['Care','Growth','Business','Enterprise'].map((p) => <option key={p}>{p}</option>)}</select>
        <input className="input" placeholder="Monthly fee PKR" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} /></div>
      <button className="btn-primary mt-3" onClick={add}>Add website under care</button></div></div>);
}
