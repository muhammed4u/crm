export type ContactStatus = 'Lead' | 'Customer' | 'Inactive';

export interface Note {
  id: string;
  content: string;
  timestamp: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: ContactStatus;
  value: number;
  lastContacted: string;
  notes: Note[];
  tags: string[];
}

export type DealStage = 'Lead' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';

export interface Deal {
  id: string;
  name: string;
  value: number;
  stage: DealStage;
  contactId: string;
  company: string;
  closeDate: string;
  probability: number; // 0 to 100
}

export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
  priority: TaskPriority;
  description?: string;
}

export type ActivityType = 'call' | 'email' | 'meeting' | 'note' | 'deal' | 'task';

export interface Activity {
  id: string;
  type: ActivityType;
  content: string;
  timestamp: string;
  contactId?: string;
  contactName?: string;
}

export interface CRMStats {
  totalRevenue: number;
  activeLeads: number;
  conversionRate: number;
  activeDealsCount: number;
}

export interface CRMNotification {
  id: string;
  content: string;
  timestamp: string;
  unread: boolean;
  type: 'deal' | 'task' | 'contact' | 'system';
}

export interface CRMUser {
  name: string;
  email: string;
  role: string;
  password?: string;
}
