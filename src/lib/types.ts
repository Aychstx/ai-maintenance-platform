export type SiteStatus = 'Healthy' | 'Warning' | 'Down';
export type Plan = 'Care' | 'Growth' | 'Business' | 'Enterprise';
export interface Site { id: string; name: string; domain: string; client: string; phone: string; plan: Plan; monthlyFee: number; status: SiteStatus; uptime: number; speedScore: number; sslDaysLeft: number; lastBackup: string; pendingUpdates: number; }
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';
export interface Ticket { id: string; site: string; client: string; phone: string; subject: string; priority: 'Low' | 'Medium' | 'High' | 'Urgent'; status: TicketStatus; slaHours: number; }
export interface Backup { id: string; site: string; type: 'Full' | 'Database' | 'Files'; sizeMb: number; status: 'Success' | 'Failed' | 'Scheduled'; date: string; retentionDays: number; }
export interface UpdateTask { id: string; site: string; item: string; kind: 'Security' | 'Plugin' | 'Theme' | 'Core' | 'Content'; status: 'Due' | 'Scheduled' | 'Completed'; due: string; }
export interface Invoice { id: string; client: string; site: string; phone: string; amount: number; paid: number; status: 'Paid' | 'Pending' | 'Partial' | 'Overdue'; due: string; method: string; }
export interface WaLog { id: string; to: string; message: string; at: string; }
