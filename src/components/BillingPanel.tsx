import { useState } from 'react';
import type { Invoice } from '../lib/types';
import { collected, outstanding, pkr, uid, waLink } from '../lib/maintenance';
import { Badge, Bar, SectionTitle } from './ui';
export default function BillingPanel({ invoices, setInvoices }: { invoices: Invoice[]; setInvoices: (i: Invoice[]) => void }) {
  const [filter, setFilter] = useState('All');
  const shown = invoices.filter((i) => filter === 'All' || i.status === filter);
  const billed = invoices.reduce((s, i) => s + i.amount, 0);
  return (<div><SectionTitle title="Maintenance Billing" sub="Monthly care-plan invoices, part payments and WhatsApp reminders." />
    <div className="card mb-4 grid gap-3 md:grid-cols-4">
      <p>Billed<br/><b className="text-xl">{pkr(billed)}</b></p><p>Collected<br/><b className="text-xl">{pkr(collected(invoices))}</b></p>
      <p>Outstanding<br/><b className="text-xl">{pkr(outstanding(invoices))}</b></p>
      <div><p className="mb-1">Collection rate {billed ? Math.round(collected(invoices) / billed * 100) : 0}%</p><Bar value={collected(invoices)} max={billed} /></div></div>
    <div className="mb-4 flex flex-wrap gap-2">{['All','Paid','Pending','Partial','Overdue'].map((f) => <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn-primary' : 'btn-soft'}>{f}</button>)}
      <button className="btn-soft" onClick={() => window.print()}>Print report</button></div>
    <div className="grid gap-4 md:grid-cols-2">{shown.map((i) => <div key={i.id} className="card">
      <div className="flex items-start justify-between gap-2"><p className="font-extrabold text-[#172333]">{i.id} — {i.client}</p><Badge text={i.status} /></div>
      <p className="mt-1 text-sm text-[#1d2227]/70">{i.site} • due {i.due} • {i.method}</p>
      <p className="mt-2 text-sm">{pkr(i.paid)} of {pkr(i.amount)} paid • balance <b>{pkr(i.amount - i.paid)}</b></p>
      <div className="mt-2"><Bar value={i.paid} max={i.amount} /></div>
      <div className="mt-3 flex flex-wrap gap-2">
        {i.paid < i.amount && <button className="btn-primary" onClick={() => setInvoices(invoices.map((x) => x.id === i.id ? { ...x, paid: x.amount, status: 'Paid' } : x))}>Mark paid</button>}
        {i.paid < i.amount && <button className="btn-soft" onClick={() => setInvoices(invoices.map((x) => x.id === i.id ? { ...x, paid: Math.min(x.amount, x.paid + 5000), status: x.paid + 5000 >= x.amount ? 'Paid' : 'Partial' } : x))}>Record PKR 5,000</button>}
        <a className="btn-soft" target="_blank" rel="noreferrer" href={waLink(i.phone, `Assalam o Alaikum ${i.client}, gentle reminder: maintenance invoice ${i.id} for ${i.site}, balance ${pkr(i.amount - i.paid)}, due ${i.due}. Thank you. — Ayesha Qaisar`)}>WhatsApp reminder</a>
      </div></div>)}</div>
    <button className="btn-primary mt-4" onClick={() => setInvoices([{ id: 'INV-2027-' + uid().slice(0, 3).toUpperCase(), client: 'New client', site: 'newsite.example', phone: '923001234567', amount: 15000, paid: 0, status: 'Pending', due: '15 Jan 2027', method: 'EasyPaisa' }, ...invoices])}>Create invoice</button></div>);
}
