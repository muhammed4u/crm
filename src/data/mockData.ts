import type { Contact, Deal, Task, Activity } from '../types/crm';

export const initialContacts: Contact[] = [
  {
    id: 'c1',
    name: 'Sarah Connor',
    email: 'sarah@cyberdyne.io',
    phone: '+1 (555) 123-4567',
    company: 'Cyberdyne Systems',
    role: 'Director of Security',
    status: 'Customer',
    value: 125000,
    lastContacted: '2026-05-18',
    notes: [
      { id: 'n1', content: 'Discussed cloud migration strategy and physical security integration.', timestamp: '2026-05-18T14:30:00Z' },
      { id: 'n2', content: 'Initial demo of the security dashboard was successful.', timestamp: '2026-05-10T10:15:00Z' }
    ],
    tags: ['Enterprise', 'Security', 'VIP']
  },
  {
    id: 'c2',
    name: 'Bruce Wayne',
    email: 'bruce@waynecorp.com',
    phone: '+1 (555) 000-0007',
    company: 'Wayne Enterprises',
    role: 'Chairman & CEO',
    status: 'Lead',
    value: 750000,
    lastContacted: '2026-05-19',
    notes: [
      { id: 'n3', content: 'Sent proposal for custom satellite monitoring software integration.', timestamp: '2026-05-19T09:00:00Z' }
    ],
    tags: ['Key Account', 'R&D', 'Tech']
  },
  {
    id: 'c3',
    name: 'Tony Stark',
    email: 'tony@starkindustries.com',
    phone: '+1 (555) 300-3000',
    company: 'Stark Industries',
    role: 'Chief Technology Officer',
    status: 'Customer',
    value: 980000,
    lastContacted: '2026-05-15',
    notes: [
      { id: 'n4', content: 'Renewed annual license for AI diagnostics module.', timestamp: '2026-05-15T16:45:00Z' },
      { id: 'n5', content: 'Complained about minor rendering lags in 3D plots. Solved with patch 2.4.', timestamp: '2026-05-02T11:20:00Z' }
    ],
    tags: ['Enterprise', 'Energy', 'High-Value']
  },
  {
    id: 'c4',
    name: 'Elena Rostova',
    email: 'elena@novatech.ru',
    phone: '+7 (900) 555-0199',
    company: 'NovaTech Solutions',
    role: 'Lead Procurement Manager',
    status: 'Lead',
    value: 45000,
    lastContacted: '2026-05-12',
    notes: [
      { id: 'n6', content: 'Requested pricing for small-scale test deployment (50 users).', timestamp: '2026-05-12T13:00:00Z' }
    ],
    tags: ['Mid-Market', 'SaaS']
  },
  {
    id: 'c5',
    name: 'Miles Dyson',
    email: 'miles@cyberdyne.io',
    phone: '+1 (555) 987-6543',
    company: 'Cyberdyne Systems',
    role: 'Lead AI Architect',
    status: 'Customer',
    value: 85000,
    lastContacted: '2026-05-17',
    notes: [
      { id: 'n7', content: 'Delivered training workshop for advanced neural mesh API.', timestamp: '2026-05-17T11:00:00Z' }
    ],
    tags: ['Developer', 'AI']
  },
  {
    id: 'c6',
    name: 'Peter Parker',
    email: 'peter@dailybugle.net',
    phone: '+1 (555) 246-8101',
    company: 'Daily Bugle',
    role: 'Freelance Photographer',
    status: 'Inactive',
    value: 5000,
    lastContacted: '2026-04-10',
    notes: [
      { id: 'n8', content: 'Account paused. Freelance budget cuts at Daily Bugle.', timestamp: '2026-04-10T15:30:00Z' }
    ],
    tags: ['Media', 'Small-Business']
  }
];

export const initialDeals: Deal[] = [
  {
    id: 'd1',
    name: 'Satellite Software Suite',
    value: 450000,
    stage: 'Proposal',
    contactId: 'c2',
    company: 'Wayne Enterprises',
    closeDate: '2026-06-30',
    probability: 60
  },
  {
    id: 'd2',
    name: 'AI Diagnostics Integration',
    value: 500000,
    stage: 'Negotiation',
    contactId: 'c3',
    company: 'Stark Industries',
    closeDate: '2026-06-15',
    probability: 85
  },
  {
    id: 'd3',
    name: 'Security Mesh License Expansion',
    value: 125000,
    stage: 'Won',
    contactId: 'c1',
    company: 'Cyberdyne Systems',
    closeDate: '2026-05-10',
    probability: 100
  },
  {
    id: 'd4',
    name: 'SaaS Pilot Deployment',
    value: 45000,
    stage: 'Contacted',
    contactId: 'c4',
    company: 'NovaTech Solutions',
    closeDate: '2026-07-20',
    probability: 30
  },
  {
    id: 'd5',
    name: 'Neural Net Cloud Infrastructure',
    value: 85000,
    stage: 'Won',
    contactId: 'c5',
    company: 'Cyberdyne Systems',
    closeDate: '2026-05-16',
    probability: 100
  },
  {
    id: 'd6',
    name: 'Automated Shield Systems Upgrade',
    value: 300000,
    stage: 'Lead',
    contactId: 'c2',
    company: 'Wayne Enterprises',
    closeDate: '2026-09-01',
    probability: 10
  },
  {
    id: 'd7',
    name: 'Bugle Media Ad Engine',
    value: 15000,
    stage: 'Lost',
    contactId: 'c6',
    company: 'Daily Bugle',
    closeDate: '2026-04-15',
    probability: 0
  }
];

export const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Follow up with Bruce Wayne on Satellite proposal',
    dueDate: '2026-05-21',
    completed: false,
    priority: 'High',
    description: 'Call his secretary or direct secure line to review section 4.2.'
  },
  {
    id: 't2',
    title: 'Prepare billing invoice for Stark Industries renewal',
    dueDate: '2026-05-20',
    completed: false,
    priority: 'High',
    description: 'Ensure PO number STARK-2026-88A is attached.'
  },
  {
    id: 't3',
    title: 'Schedule check-in with Sarah Connor',
    dueDate: '2026-05-25',
    completed: false,
    priority: 'Medium',
    description: 'Follow up on security mesh license performance feedback.'
  },
  {
    id: 't4',
    title: 'Archive inactive contact: Peter Parker',
    dueDate: '2026-05-18',
    completed: true,
    priority: 'Low',
    description: 'Move to inactive state and tag appropriately.'
  }
];

export const initialActivities: Activity[] = [
  {
    id: 'a1',
    type: 'email',
    content: 'Sent detailed PDF proposal for satellite monitoring modules to Bruce Wayne.',
    timestamp: '2026-05-19T09:00:00Z',
    contactId: 'c2',
    contactName: 'Bruce Wayne'
  },
  {
    id: 'a2',
    type: 'call',
    content: 'Phone call with Sarah Connor regarding cloud migration. Security requirements clarified.',
    timestamp: '2026-05-18T14:30:00Z',
    contactId: 'c1',
    contactName: 'Sarah Connor'
  },
  {
    id: 'a3',
    type: 'meeting',
    content: 'Delivered neural mesh workshop for AI developers at Cyberdyne.',
    timestamp: '2026-05-17T11:00:00Z',
    contactId: 'c5',
    contactName: 'Miles Dyson'
  },
  {
    id: 'a4',
    type: 'deal',
    content: 'Deal "Neural Net Cloud Infrastructure" closed WON ($85,000).',
    timestamp: '2026-05-16T15:20:00Z',
    contactId: 'c5',
    contactName: 'Miles Dyson'
  },
  {
    id: 'a5',
    type: 'note',
    content: 'Tony Stark requested patch 2.4 fix for 3D plot rendering logs.',
    timestamp: '2026-05-15T16:45:00Z',
    contactId: 'c3',
    contactName: 'Tony Stark'
  }
];
