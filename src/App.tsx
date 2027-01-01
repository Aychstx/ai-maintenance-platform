import { useState } from 'react';
import Header, { type Tab } from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import SitesPanel from './components/SitesPanel';
import TicketsPanel from './components/TicketsPanel';
import BackupsPanel from './components/BackupsPanel';
import UpdatesPanel from './components/UpdatesPanel';
import BillingPanel from './components/BillingPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedBackups, seedInvoices, seedSites, seedTickets, seedUpdates } from './lib/data';
import type { Backup, Invoice, Site, Ticket, UpdateTask, WaLog } from './lib/types';
import { healthScore, mrr, pkr } from './lib/maintenance';
export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [sites, setSites] = useLocalStorage<Site[]>('ai-maintenance-sites', seedSites);
  const [tickets, setTickets] = useLocalStorage<Ticket[]>('ai-maintenance-tickets', seedTickets);
  const [backups, setBackups] = useLocalStorage<Backup[]>('ai-maintenance-backups', seedBackups);
  const [updates, setUpdates] = useLocalStorage<UpdateTask[]>('ai-maintenance-updates', seedUpdates);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('ai-maintenance-invoices', seedInvoices);
  const [log, setLog] = useLocalStorage<WaLog[]>('ai-maintenance-wa-log', []);
  const stats = [
    { label: 'Health Score', value: healthScore(sites, backups, updates, tickets, invoices) + '/100', sub: 'AI maintenance score' },
    { label: 'Websites Under Care', value: String(sites.length), sub: sites.filter((s) => s.status === 'Down').length + ' down right now' },
    { label: 'Avg Uptime', value: (sites.reduce((s, x) => s + x.uptime, 0) / sites.length).toFixed(2) + '%', sub: 'across all client sites' },
    { label: 'Open Tickets', value: String(tickets.filter((t) => t.status !== 'Resolved').length), sub: tickets.filter((t) => t.priority === 'Urgent' && t.status !== 'Resolved').length + ' urgent' },
    { label: 'Monthly Revenue', value: pkr(mrr(sites)), sub: 'recurring care plans' },
    { label: 'Updates Due', value: String(updates.filter((u) => u.status === 'Due').length), sub: backups.filter((b) => b.status === 'Failed').length + ' failed backups' },
  ];
  return (<div className="min-h-screen">
    <Header tab={tab} setTab={setTab} /><StatsBar stats={stats} />
    <main className="mx-auto max-w-7xl px-4 py-6">
      {tab === 'Overview' && <OverviewPanel sites={sites} backups={backups} updates={updates} tickets={tickets} invoices={invoices} />}
      {tab === 'Sites' && <SitesPanel sites={sites} setSites={setSites} />}
      {tab === 'Tickets' && <TicketsPanel tickets={tickets} setTickets={setTickets} />}
      {tab === 'Backups' && <BackupsPanel backups={backups} setBackups={setBackups} />}
      {tab === 'Updates' && <UpdatesPanel updates={updates} setUpdates={setUpdates} />}
      {tab === 'Billing' && <BillingPanel invoices={invoices} setInvoices={setInvoices} />}
      {tab === 'Analytics' && <AnalyticsPanel sites={sites} backups={backups} updates={updates} tickets={tickets} invoices={invoices} />}
      {tab === 'WhatsApp' && <WhatsAppPanel sites={sites} log={log} setLog={setLog} />}
    </main>
    <footer className="bg-[#172333] py-6 text-center text-sm text-white/80">
      <p className="font-bold text-white">AI Website Maintenance Platform — by Ayesha Qaisar</p>
      <p>Professional Web Developer, Researcher and Mentor • Full-stack websites, AI applications and maintenance services</p>
      <p className="mt-1">Sample data is clearly labelled. Custom full-stack version connects live monitoring, client logins and a cloud database. Contact: aychstx@gmail.com</p>
    </footer></div>);
}
