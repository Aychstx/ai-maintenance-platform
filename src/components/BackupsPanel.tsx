import type { Backup } from '../lib/types';
import { uid } from '../lib/maintenance';
import { Badge, Bar, SectionTitle } from './ui';
export default function BackupsPanel({ backups, setBackups }: { backups: Backup[]; setBackups: (b: Backup[]) => void }) {
  const ok = backups.filter((b) => b.status === 'Success').length;
  const totalGb = (backups.reduce((s, b) => s + b.sizeMb, 0) / 1024).toFixed(2);
  return (<div><SectionTitle title="Backups and Restore Points" sub="Full, database and file backups with retention — restore before you ever need it." />
    <div className="card mb-4 grid gap-3 md:grid-cols-3"><p className="font-bold">{ok}/{backups.length} backups successful</p><p className="font-bold">{totalGb} GB stored</p><p className="font-bold">{backups.filter((b) => b.status === 'Failed').length} failed — retry now</p></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{backups.map((b) => <div key={b.id} className="card">
      <div className="flex items-start justify-between gap-2"><p className="font-extrabold text-[#172333]">{b.site}</p><Badge text={b.status} /></div>
      <p className="mt-2 text-sm">{b.type} backup • {b.sizeMb ? b.sizeMb + ' MB' : 'no data'} • {b.date}</p>
      <p className="text-sm">Retention {b.retentionDays} days</p><div className="mt-2"><Bar value={b.sizeMb} max={1240} /></div>
      <div className="mt-3 flex gap-2">
        <button className="btn-soft" onClick={() => setBackups(backups.map((x) => x.id === b.id ? { ...x, status: 'Success', sizeMb: x.sizeMb || 512, date: 'Just now' } : x))}>{b.status === 'Failed' ? 'Retry backup' : 'Run backup now'}</button>
        <button className="btn-primary" onClick={() => setBackups([{ ...b, id: uid(), status: 'Scheduled', date: 'Tonight 02:00' }, ...backups])}>Schedule</button>
      </div></div>)}</div>
    <p className="mt-4 text-sm text-[#1d2227]/70">Demo note: backups here are simulated. A custom full-stack build connects real cloud storage, restore testing and failure alerts.</p></div>);
}
