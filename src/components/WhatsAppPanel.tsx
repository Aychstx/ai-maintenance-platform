import { useState } from 'react';
import type { Site, WaLog } from '../lib/types';
import { pkr, uid, waLink } from '../lib/maintenance';
import { SectionTitle } from './ui';
const TEMPLATES = [
  { name: 'Monthly report', body: (s: Site) => `Assalam o Alaikum ${s.client}, your ${s.domain} monthly report: uptime ${s.uptime}%, speed ${s.speedScore}/100, backups successful, ${s.pendingUpdates} updates handled. Your website is in safe hands. — Ayesha Qaisar` },
  { name: 'Payment reminder', body: (s: Site) => `Assalam o Alaikum ${s.client}, gentle reminder for ${s.domain} ${s.plan} care plan: ${pkr(s.monthlyFee)} for this month. Thank you for trusting us. — Ayesha Qaisar` },
  { name: 'Security done', body: (s: Site) => `Assalam o Alaikum ${s.client}, good news: security patches and backups for ${s.domain} are complete and verified. No action needed from your side. — Ayesha Qaisar` },
  { name: 'Upgrade offer', body: (s: Site) => `Assalam o Alaikum ${s.client}, ${s.domain} can load even faster with our Business care plan: priority support, daily backups and speed optimisation. Shall I share details? — Ayesha Qaisar` },
];
export default function WhatsAppPanel({ sites, log, setLog }: { sites: Site[]; log: WaLog[]; setLog: (l: WaLog[]) => void }) {
  const [siteId, setSiteId] = useState(sites[0]?.id || ''); const [tpl, setTpl] = useState(0);
  const site = sites.find((s) => s.id === siteId) || sites[0];
  const message = site ? TEMPLATES[tpl].body(site) : '';
  return (<div><SectionTitle title="WhatsApp Client Centre" sub="Personalised reports, reminders and offers — one tap to send." />
    <div className="grid gap-4 lg:grid-cols-2"><div className="card">
      <label className="label">Client website</label>
      <select className="input" value={siteId} onChange={(e) => setSiteId(e.target.value)}>{sites.map((s) => <option key={s.id} value={s.id}>{s.domain} — {s.client}</option>)}</select>
      <label className="label mt-3">Template</label>
      <div className="flex flex-wrap gap-2">{TEMPLATES.map((t, i) => <button key={t.name} onClick={() => setTpl(i)} className={tpl === i ? 'btn-primary' : 'btn-soft'}>{t.name}</button>)}</div>
      <div className="mt-4 rounded-2xl bg-[#f8ede5] p-4 text-sm">{message}</div>
      {site && <a className="btn-primary mt-4 inline-block" target="_blank" rel="noreferrer" href={waLink(site.phone, message)}
        onClick={() => setLog([{ id: uid(), to: site.client, message, at: new Date().toLocaleString() }, ...log])}>Send on WhatsApp</a>}
      <p className="mt-3 text-xs text-[#1d2227]/65">Demo note: opens WhatsApp with the message ready. A custom build connects the WhatsApp Business API for automatic reports.</p></div>
    <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Message log</h3>
      {log.length ? <ul className="space-y-2">{log.map((l) => <li key={l.id} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm"><b>{l.to}</b> • {l.at}<br/>{l.message}</li>)}</ul> : <p className="text-sm">No messages sent yet in this demo.</p>}</div></div></div>);
}
