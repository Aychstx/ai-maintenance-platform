import type { Backup, Invoice, Site, Ticket, UpdateTask } from './types';
export const pkr = (n: number) => 'PKR ' + Math.round(n).toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const outstanding = (invoices: Invoice[]) => invoices.reduce((s, i) => s + Math.max(0, i.amount - i.paid), 0);
export const collected = (invoices: Invoice[]) => invoices.reduce((s, i) => s + i.paid, 0);
export const mrr = (sites: Site[]) => sites.reduce((s, x) => s + x.monthlyFee, 0);
/** AI-style maintenance health: uptime, speed, SSL, backups, updates, tickets, collections. */
export function healthScore(sites: Site[], backups: Backup[], updates: UpdateTask[], tickets: Ticket[], invoices: Invoice[]): number {
  if (!sites.length) return 0;
  const uptime = sites.reduce((s, x) => s + x.uptime, 0) / sites.length;
  const speed = sites.reduce((s, x) => s + x.speedScore, 0) / sites.length;
  const sslOk = sites.filter((x) => x.sslDaysLeft > 14).length / sites.length;
  const backupOk = backups.length ? backups.filter((b) => b.status === 'Success').length / backups.length : 0;
  const updatesDone = updates.length ? updates.filter((u) => u.status === 'Completed').length / updates.length : 1;
  const ticketLoad = Math.max(0, 1 - tickets.filter((t) => t.status !== 'Resolved').length / 10);
  const billed = invoices.reduce((s, i) => s + i.amount, 0);
  const collectRate = billed ? collected(invoices) / billed : 1;
  return Math.round(uptime * 0.25 + speed * 0.2 + sslOk * 100 * 0.1 + backupOk * 100 * 0.15 + updatesDone * 100 * 0.1 + ticketLoad * 100 * 0.1 + collectRate * 100 * 0.1);
}
export function riskScore(site: Site): number {
  return Math.min(99, Math.round((100 - site.uptime) * 8 + (100 - site.speedScore) * 0.4 + site.pendingUpdates * 6 + (site.sslDaysLeft < 14 ? 25 : 0) + (site.status === 'Down' ? 40 : site.status === 'Warning' ? 15 : 0)));
}
export function alerts(sites: Site[], backups: Backup[], updates: UpdateTask[], tickets: Ticket[], invoices: Invoice[]): string[] {
  const out: string[] = [];
  sites.filter((s) => s.status === 'Down').forEach((s) => out.push(`Site down: ${s.domain} (${s.client})`));
  backups.filter((b) => b.status === 'Failed').forEach((b) => out.push(`Backup failed: ${b.site} ${b.type}`));
  sites.filter((s) => s.sslDaysLeft <= 14).forEach((s) => out.push(`SSL expiring in ${s.sslDaysLeft} days: ${s.domain}`));
  updates.filter((u) => u.status === 'Due' && u.kind === 'Security').forEach((u) => out.push(`Security update due: ${u.item} on ${u.site}`));
  tickets.filter((t) => t.priority === 'Urgent' && t.status !== 'Resolved').forEach((t) => out.push(`Urgent ticket: ${t.subject} (${t.site})`));
  invoices.filter((i) => i.status === 'Overdue').forEach((i) => out.push(`Overdue ${i.id}: ${pkr(i.amount - i.paid)} from ${i.client}`));
  return out.slice(0, 6);
}
export const waLink = (phone: string, message: string) => `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
