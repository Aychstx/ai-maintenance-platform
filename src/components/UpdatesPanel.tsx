import { useState } from 'react';
import type { UpdateTask } from '../lib/types';
import { uid } from '../lib/maintenance';
import { Badge, SectionTitle } from './ui';
export default function UpdatesPanel({ updates, setUpdates }: { updates: UpdateTask[]; setUpdates: (u: UpdateTask[]) => void }) {
  const [filter, setFilter] = useState('All');
  const shown = updates.filter((u) => filter === 'All' || u.status === filter || u.kind === filter);
  return (<div><SectionTitle title="Updates and Security Patches" sub="Security, plugin, theme, core and content updates — nothing left to rot." />
    <div className="card mb-4 flex flex-wrap gap-2">{['All','Due','Scheduled','Completed','Security','Plugin','Core'].map((f) => <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn-primary' : 'btn-soft'}>{f}</button>)}
      <span className="self-center text-sm font-bold">{updates.filter((u) => u.status === 'Due').length} due now</span></div>
    <div className="grid gap-4 md:grid-cols-2">{shown.map((u) => <div key={u.id} className="card">
      <div className="flex items-start justify-between gap-2"><p className="font-extrabold text-[#172333]">{u.item}</p><Badge text={u.status} /></div>
      <p className="mt-1 text-sm text-[#1d2227]/70">{u.site} • {u.kind} • due {u.due}</p>
      <div className="mt-3 flex gap-2">
        {u.status !== 'Completed' && <button className="btn-primary" onClick={() => setUpdates(updates.map((x) => x.id === u.id ? { ...x, status: 'Completed', due: 'Done just now' } : x))}>Apply update</button>}
        {u.status === 'Due' && <button className="btn-soft" onClick={() => setUpdates(updates.map((x) => x.id === u.id ? { ...x, status: 'Scheduled', due: 'Tonight' } : x))}>Schedule tonight</button>}
      </div></div>)}</div>
    <button className="btn-primary mt-4" onClick={() => setUpdates([{ id: uid(), site: 'all client sites', item: 'Monthly security audit', kind: 'Security', status: 'Scheduled', due: '1st of month' }, ...updates])}>Schedule monthly security audit</button></div>);
}
