import type { Backup, Invoice, Site, Ticket, UpdateTask } from './types';
// Sample data, clearly labelled in the UI. Replace with live monitoring in a custom build.
export const seedSites: Site[] = [
  { id: 's1', name: 'Lahore Fashion Store', domain: 'lahorefashion.example', client: 'Fatima Noor', phone: '923001234567', plan: 'Business', monthlyFee: 25000, status: 'Healthy', uptime: 99.98, speedScore: 94, sslDaysLeft: 210, lastBackup: 'Today 02:00', pendingUpdates: 1 },
  { id: 's2', name: 'Islamabad Clinic', domain: 'islamabadclinic.example', client: 'Dr Ahmed Raza', phone: '923219876543', plan: 'Enterprise', monthlyFee: 45000, status: 'Warning', uptime: 99.72, speedScore: 81, sslDaysLeft: 12, lastBackup: 'Yesterday 02:00', pendingUpdates: 4 },
  { id: 's3', name: 'Karachi Properties', domain: 'karachiproperties.example', client: 'Bilal Sheikh', phone: '923334455667', plan: 'Growth', monthlyFee: 15000, status: 'Healthy', uptime: 99.95, speedScore: 90, sslDaysLeft: 160, lastBackup: 'Today 03:00', pendingUpdates: 0 },
  { id: 's4', name: 'Rawalpindi Academy', domain: 'rawalpindiacademy.example', client: 'Maryam Tariq', phone: '923451122334', plan: 'Growth', monthlyFee: 15000, status: 'Healthy', uptime: 99.9, speedScore: 88, sslDaysLeft: 95, lastBackup: 'Today 01:30', pendingUpdates: 2 },
  { id: 's5', name: 'Peshawar Wholesale', domain: 'peshawarwholesale.example', client: 'Usman Khan', phone: '923129988776', plan: 'Business', monthlyFee: 25000, status: 'Down', uptime: 97.4, speedScore: 63, sslDaysLeft: 40, lastBackup: '2 days ago', pendingUpdates: 6 },
  { id: 's6', name: 'Multan Restaurant', domain: 'multanrestaurant.example', client: 'Hassan Ali', phone: '923067778899', plan: 'Care', monthlyFee: 8000, status: 'Healthy', uptime: 99.85, speedScore: 86, sslDaysLeft: 300, lastBackup: 'Today 04:00', pendingUpdates: 1 },
  { id: 's7', name: 'Faisalabad Textiles', domain: 'faisalabadtextiles.example', client: 'Ayesha Malik', phone: '923215566778', plan: 'Enterprise', monthlyFee: 45000, status: 'Healthy', uptime: 99.99, speedScore: 96, sslDaysLeft: 240, lastBackup: 'Today 02:30', pendingUpdates: 0 },
  { id: 's8', name: 'Quetta Travels', domain: 'quettatravels.example', client: 'Imran Baloch', phone: '923338899001', plan: 'Care', monthlyFee: 8000, status: 'Warning', uptime: 99.1, speedScore: 74, sslDaysLeft: 28, lastBackup: 'Yesterday 05:00', pendingUpdates: 3 },
];
export const seedTickets: Ticket[] = [
  { id: 'TKT-1041', site: 'peshawarwholesale.example', client: 'Usman Khan', phone: '923129988776', subject: 'Website not opening for customers', priority: 'Urgent', status: 'In Progress', slaHours: 2 },
  { id: 'TKT-1040', site: 'islamabadclinic.example', client: 'Dr Ahmed Raza', phone: '923219876543', subject: 'Appointment form emails delayed', priority: 'High', status: 'Open', slaHours: 8 },
  { id: 'TKT-1039', site: 'lahorefashion.example', client: 'Fatima Noor', phone: '923001234567', subject: 'Add Eid sale banner on homepage', priority: 'Medium', status: 'Open', slaHours: 24 },
  { id: 'TKT-1038', site: 'rawalpindiacademy.example', client: 'Maryam Tariq', phone: '923451122334', subject: 'Update admission dates for 2027', priority: 'Medium', status: 'In Progress', slaHours: 24 },
  { id: 'TKT-1037', site: 'karachiproperties.example', client: 'Bilal Sheikh', phone: '923334455667', subject: 'New property photos upload', priority: 'Low', status: 'Resolved', slaHours: 48 },
  { id: 'TKT-1036', site: 'quettatravels.example', client: 'Imran Baloch', phone: '923338899001', subject: 'Homepage loading slowly on mobile', priority: 'High', status: 'Open', slaHours: 8 },
];
export const seedBackups: Backup[] = [
  { id: 'b1', site: 'lahorefashion.example', type: 'Full', sizeMb: 842, status: 'Success', date: 'Today 02:00', retentionDays: 30 },
  { id: 'b2', site: 'islamabadclinic.example', type: 'Database', sizeMb: 126, status: 'Success', date: 'Yesterday 02:00', retentionDays: 90 },
  { id: 'b3', site: 'peshawarwholesale.example', type: 'Full', sizeMb: 0, status: 'Failed', date: 'Today 02:00', retentionDays: 30 },
  { id: 'b4', site: 'faisalabadtextiles.example', type: 'Full', sizeMb: 1240, status: 'Success', date: 'Today 02:30', retentionDays: 90 },
  { id: 'b5', site: 'karachiproperties.example', type: 'Files', sizeMb: 458, status: 'Success', date: 'Today 03:00', retentionDays: 30 },
  { id: 'b6', site: 'rawalpindiacademy.example', type: 'Full', sizeMb: 612, status: 'Scheduled', date: 'Tonight 01:30', retentionDays: 30 },
  { id: 'b7', site: 'multanrestaurant.example', type: 'Database', sizeMb: 84, status: 'Success', date: 'Today 04:00', retentionDays: 14 },
  { id: 'b8', site: 'quettatravels.example', type: 'Full', sizeMb: 390, status: 'Success', date: 'Yesterday 05:00', retentionDays: 14 },
];
export const seedUpdates: UpdateTask[] = [
  { id: 'u1', site: 'islamabadclinic.example', item: 'Security patch 6.8.1', kind: 'Security', status: 'Due', due: 'Today' },
  { id: 'u2', site: 'peshawarwholesale.example', item: 'Payment gateway plugin', kind: 'Plugin', status: 'Due', due: 'Today' },
  { id: 'u3', site: 'lahorefashion.example', item: 'Theme refresh 4.2', kind: 'Theme', status: 'Scheduled', due: 'Tomorrow' },
  { id: 'u4', site: 'rawalpindiacademy.example', item: 'Admissions content update', kind: 'Content', status: 'Scheduled', due: 'Tomorrow' },
  { id: 'u5', site: 'faisalabadtextiles.example', item: 'Core framework 19.2', kind: 'Core', status: 'Completed', due: 'Yesterday' },
  { id: 'u6', site: 'quettatravels.example', item: 'Image compression pass', kind: 'Content', status: 'Due', due: 'This week' },
  { id: 'u7', site: 'karachiproperties.example', item: 'Security headers audit', kind: 'Security', status: 'Completed', due: 'Yesterday' },
  { id: 'u8', site: 'multanrestaurant.example', item: 'Menu prices update', kind: 'Content', status: 'Scheduled', due: 'Friday' },
];
export const seedInvoices: Invoice[] = [
  { id: 'INV-2027-201', client: 'Fatima Noor', site: 'lahorefashion.example', phone: '923001234567', amount: 25000, paid: 25000, status: 'Paid', due: '01 Jan 2027', method: 'EasyPaisa' },
  { id: 'INV-2027-202', client: 'Dr Ahmed Raza', site: 'islamabadclinic.example', phone: '923219876543', amount: 45000, paid: 20000, status: 'Partial', due: '05 Jan 2027', method: 'Bank' },
  { id: 'INV-2027-203', client: 'Usman Khan', site: 'peshawarwholesale.example', phone: '923129988776', amount: 25000, paid: 0, status: 'Overdue', due: '28 Dec 2026', method: 'EasyPaisa' },
  { id: 'INV-2027-204', client: 'Bilal Sheikh', site: 'karachiproperties.example', phone: '923334455667', amount: 15000, paid: 15000, status: 'Paid', due: '01 Jan 2027', method: 'Bank' },
  { id: 'INV-2027-205', client: 'Maryam Tariq', site: 'rawalpindiacademy.example', phone: '923451122334', amount: 15000, paid: 0, status: 'Pending', due: '08 Jan 2027', method: 'EasyPaisa' },
  { id: 'INV-2027-206', client: 'Ayesha Malik', site: 'faisalabadtextiles.example', phone: '923215566778', amount: 45000, paid: 45000, status: 'Paid', due: '01 Jan 2027', method: 'Bank' },
  { id: 'INV-2027-207', client: 'Hassan Ali', site: 'multanrestaurant.example', phone: '923067778899', amount: 8000, paid: 8000, status: 'Paid', due: '02 Jan 2027', method: 'Cash' },
  { id: 'INV-2027-208', client: 'Imran Baloch', site: 'quettatravels.example', phone: '923338899001', amount: 8000, paid: 0, status: 'Pending', due: '09 Jan 2027', method: 'EasyPaisa' },
];
