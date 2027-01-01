export const TABS = ['Overview','Sites','Tickets','Backups','Updates','Billing','Analytics','WhatsApp'] as const;
export type Tab = typeof TABS[number];
export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (<header className="bg-[#172333] text-white"><div className="mx-auto max-w-7xl px-4 py-5">
    <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0]">AI WEBSITE MAINTENANCE • BY AYESHA QAISAR</p>
    <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-3xl font-extrabold">AI Website Maintenance Platform</h1>
      <p className="text-sm text-white/75">Sites, tickets, backups, updates, billing and support — one flagship maintenance command centre.</p></div>
      <a className="rounded-xl bg-[#e8cfc0] px-4 py-2 text-sm font-bold text-[#172333]" href="mailto:aychstx@gmail.com">Book Website Audit</a></div>
    <nav className="mt-4 flex flex-wrap gap-2">{TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-bold ${tab === t ? 'bg-white text-[#172333]' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t}</button>)}</nav>
  </div></header>);
}
