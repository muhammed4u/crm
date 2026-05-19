import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Contact, Deal, Task, Activity, DealStage, Note, CRMNotification, CRMUser } from '../types/crm';
import { initialContacts, initialDeals, initialTasks, initialActivities } from '../data/mockData';

export type CRMView = 'dashboard' | 'deals' | 'contacts' | 'analytics' | 'settings';

interface CRMContextType {
  contacts: Contact[];
  deals: Deal[];
  tasks: Task[];
  activities: Activity[];
  currentView: CRMView;
  activeContactId: string | null;
  theme: 'light' | 'dark';
  currency: 'USD' | 'SAR' | 'AED' | 'EGP';
  globalSearch: string;
  notifications: CRMNotification[];
  isAuthenticated: boolean;
  user: CRMUser | null;
  users: CRMUser[];
  setCurrentView: (view: CRMView) => void;
  setActiveContactId: (id: string | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setCurrency: (currency: 'USD' | 'SAR' | 'AED' | 'EGP') => void;
  setGlobalSearch: (search: string) => void;
  clearUnreadNotifications: () => void;
  formatCurrency: (val: number) => string;
  login: (email: string, password: string, rememberMe: boolean) => Promise<boolean>;
  logout: () => void;
  registerUser: (name: string, email: string, role: string, password: string) => boolean;
  // Contact Operations
  addContact: (contact: Omit<Contact, 'id' | 'lastContacted' | 'notes' | 'value'> & { value?: number }) => void;
  updateContact: (contact: Contact) => void;
  deleteContact: (id: string) => void;
  addNoteToContact: (contactId: string, content: string) => void;
  // Deal Operations
  addDeal: (deal: Omit<Deal, 'id'>) => void;
  updateDealStage: (dealId: string, stage: DealStage) => void;
  updateDeal: (deal: Deal) => void;
  deleteDeal: (id: string) => void;
  // Task Operations
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTaskComplete: (taskId: string) => void;
  deleteTask: (id: string) => void;
  // Activity Operations
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const local = localStorage.getItem('crm_contacts');
    return local ? JSON.parse(local) : initialContacts;
  });

  const [deals, setDeals] = useState<Deal[]>(() => {
    const local = localStorage.getItem('crm_deals');
    return local ? JSON.parse(local) : initialDeals;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const local = localStorage.getItem('crm_tasks');
    return local ? JSON.parse(local) : initialTasks;
  });

  const [activities, setActivities] = useState<Activity[]>(() => {
    const local = localStorage.getItem('crm_activities');
    return local ? JSON.parse(local) : initialActivities;
  });

  const [currentView, setCurrentView] = useState<CRMView>(() => {
    const local = localStorage.getItem('crm_view');
    return (local as CRMView) || 'dashboard';
  });

  const [activeContactId, setActiveContactId] = useState<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const local = localStorage.getItem('crm_theme');
    if (local === 'dark' || local === 'light') return local;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Dynamic currency state
  const [currency, setCurrencyState] = useState<'USD' | 'SAR' | 'AED' | 'EGP'>(() => {
    const local = localStorage.getItem('crm_currency');
    return (local as 'USD' | 'SAR' | 'AED' | 'EGP') || 'USD';
  });

  // Global search input state
  const [globalSearch, setGlobalSearch] = useState('');

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('crm_auth') === 'true';
  });

  const [user, setUser] = useState<CRMUser | null>(() => {
    const local = localStorage.getItem('crm_user');
    return local ? JSON.parse(local) : null;
  });

  // User Accounts Database State
  const [users, setUsers] = useState<CRMUser[]>(() => {
    const local = localStorage.getItem('crm_users');
    if (local) return JSON.parse(local);
    return [
      { email: 'admin@apexcrm.com', password: 'admin', name: 'Muhammed Ahmed', role: 'Sales Director' },
      { email: 'agent@apexcrm.com', password: 'agent', name: 'Sarah Jenkins', role: 'Sales Agent' }
    ];
  });

  // Dynamic notifications state
  const [notifications, setNotifications] = useState<CRMNotification[]>(() => {
    const local = localStorage.getItem('crm_notifications');
    if (local) return JSON.parse(local);
    return [
      {
        id: 'n_1',
        content: 'Deal "Tony Stark Diagnostics" closed WON successfully!',
        timestamp: new Date(Date.now() - 600000).toISOString(),
        unread: true,
        type: 'deal'
      },
      {
        id: 'n_2',
        content: 'You have an overdue task: follow up with Bruce Wayne.',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        unread: true,
        type: 'task'
      },
      {
        id: 'n_3',
        content: 'Miles Dyson updated notes on cloud migration.',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        unread: false,
        type: 'contact'
      }
    ];
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('crm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('crm_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('crm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('crm_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('crm_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('crm_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('crm_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('crm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('crm_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Notifications Helpers
  const addNotification = (content: string, type: 'deal' | 'task' | 'contact' | 'system') => {
    const newNotification: CRMNotification = {
      id: `n_${Date.now()}`,
      content,
      timestamp: new Date().toISOString(),
      unread: true,
      type
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const clearUnreadNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const setCurrency = (c: 'USD' | 'SAR' | 'AED' | 'EGP') => {
    setCurrencyState(c);
    addNotification(`System base currency updated to ${c}`, 'system');
  };

  // Dynamic currency value calculations
  const formatCurrency = (val: number): string => {
    const rates = {
      USD: { rate: 1.0, symbol: '$' },
      SAR: { rate: 3.75, symbol: 'SAR ' },
      AED: { rate: 3.67, symbol: 'AED ' },
      EGP: { rate: 47.0, symbol: 'EGP ' }
    };
    const info = rates[currency] || rates.USD;
    const converted = val * info.rate;
    return `${info.symbol}${converted.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  // Login handler
  const login = async (email: string, password: string, rememberMe: boolean): Promise<boolean> => {
    // Premium loading simulation
    await new Promise(resolve => setTimeout(resolve, 800));

    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (found) {
      const userProfile = { name: found.name, email: found.email, role: found.role };
      setUser(userProfile);
      setIsAuthenticated(true);

      if (rememberMe) {
        localStorage.setItem('crm_auth', 'true');
        localStorage.setItem('crm_user', JSON.stringify(userProfile));
      } else {
        // Temp session flags
        sessionStorage.setItem('crm_auth_temp', 'true');
        sessionStorage.setItem('crm_user_temp', JSON.stringify(userProfile));
      }

      addNotification(`User ${found.name} signed in successfully`, 'system');
      return true;
    }

    return false;
  };

  // Logout handler
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('crm_auth');
    localStorage.removeItem('crm_user');
    sessionStorage.removeItem('crm_auth_temp');
    sessionStorage.removeItem('crm_user_temp');
    addNotification('User signed out of session', 'system');
  };

  // Register User account handler
  const registerUser = (name: string, email: string, role: string, password: string): boolean => {
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;

    const newUser: CRMUser = { name, email, role, password };
    setUsers(prev => [...prev, newUser]);
    addNotification(`New user account registered for ${name} (${role})`, 'system');
    return true;
  };

  // Auto-check temp sessions on mount
  useEffect(() => {
    const tempAuth = sessionStorage.getItem('crm_auth_temp') === 'true';
    const tempUser = sessionStorage.getItem('crm_user_temp');
    if (tempAuth && tempUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(tempUser));
    }
  }, []);

  // Contact operations
  const addContact = (contactData: Omit<Contact, 'id' | 'lastContacted' | 'notes' | 'value'> & { value?: number }) => {
    const newContact: Contact = {
      ...contactData,
      id: `c_${Date.now()}`,
      value: contactData.value || 0,
      lastContacted: new Date().toISOString().split('T')[0],
      notes: [],
    };
    setContacts(prev => [newContact, ...prev]);

    // Log Activity & Notification
    addActivity({
      type: 'email',
      content: `New contact created: ${newContact.name} (${newContact.company})`,
      contactId: newContact.id,
      contactName: newContact.name,
    });
    addNotification(`New contact created: ${newContact.name} (${newContact.company})`, 'contact');
  };

  const updateContact = (updatedContact: Contact) => {
    setContacts(prev => prev.map(c => (c.id === updatedContact.id ? updatedContact : c)));
  };

  const deleteContact = (id: string) => {
    const contact = contacts.find(c => c.id === id);
    setContacts(prev => prev.filter(c => c.id !== id));
    setDeals(prev => prev.filter(d => d.contactId !== id));

    // Log Activity & Notification
    if (contact) {
      addActivity({
        type: 'note',
        content: `Deleted contact: ${contact.name} and all associated deals.`,
      });
      addNotification(`Deleted contact: ${contact.name}`, 'contact');
    }
  };

  const addNoteToContact = (contactId: string, content: string) => {
    const newNote: Note = {
      id: `n_${Date.now()}`,
      content,
      timestamp: new Date().toISOString(),
    };

    setContacts(prev =>
      prev.map(c => {
        if (c.id === contactId) {
          return {
            ...c,
            lastContacted: new Date().toISOString().split('T')[0],
            notes: [newNote, ...c.notes],
          };
        }
        return c;
      })
    );

    // Log Activity & Notification
    const contact = contacts.find(c => c.id === contactId);
    addActivity({
      type: 'note',
      content: `Added a note for ${contact?.name || 'Contact'}: "${content.substring(0, 40)}${content.length > 40 ? '...' : ''}"`,
      contactId,
      contactName: contact?.name,
    });
    if (contact) {
      addNotification(`New timeline note added to ${contact.name}`, 'contact');
    }
  };

  // Deal operations
  const addDeal = (dealData: Omit<Deal, 'id'>) => {
    const newDeal: Deal = {
      ...dealData,
      id: `d_${Date.now()}`,
    };
    setDeals(prev => [newDeal, ...prev]);

    // Recalculate contact value
    updateContactValue(dealData.contactId, [newDeal, ...deals]);

    // Log Activity & Notification
    addActivity({
      type: 'deal',
      content: `Created deal "${newDeal.name}" for ${newDeal.company} with value ${formatCurrency(newDeal.value)}`,
      contactId: dealData.contactId,
    });
    addNotification(`Created deal "${newDeal.name}" for ${newDeal.company} valued at ${formatCurrency(newDeal.value)}`, 'deal');
  };

  const updateDealStage = (dealId: string, stage: DealStage) => {
    let updatedDealName = '';
    let contactId = '';
    let val = 0;

    setDeals(prev => {
      const nextDeals = prev.map(d => {
        if (d.id === dealId) {
          updatedDealName = d.name;
          contactId = d.contactId;
          val = d.value;
          return { ...d, stage, probability: stage === 'Won' ? 100 : stage === 'Lost' ? 0 : d.probability };
        }
        return d;
      });

      if (contactId) {
        setTimeout(() => updateContactValue(contactId, nextDeals), 0);
      }
      return nextDeals;
    });

    // Log Activity & Notification
    addActivity({
      type: 'deal',
      content: `Deal "${updatedDealName}" stage updated to ${stage} (${formatCurrency(val)})`,
      contactId: contactId || undefined,
    });

    if (stage === 'Won') {
      addNotification(`Deal "${updatedDealName}" closed WON successfully! (${formatCurrency(val)})`, 'deal');
    } else if (stage === 'Lost') {
      addNotification(`Deal "${updatedDealName}" closed LOST. (${formatCurrency(val)})`, 'deal');
    } else {
      addNotification(`Deal "${updatedDealName}" moved to stage: ${stage}`, 'deal');
    }
  };

  const updateDeal = (updatedDeal: Deal) => {
    setDeals(prev => {
      const nextDeals = prev.map(d => (d.id === updatedDeal.id ? updatedDeal : d));
      setTimeout(() => updateContactValue(updatedDeal.contactId, nextDeals), 0);
      return nextDeals;
    });
    addNotification(`Deal "${updatedDeal.name}" details updated`, 'deal');
  };

  const deleteDeal = (id: string) => {
    const deal = deals.find(d => d.id === id);
    setDeals(prev => {
      const nextDeals = prev.filter(d => d.id !== id);
      if (deal) {
        setTimeout(() => updateContactValue(deal.contactId, nextDeals), 0);
      }
      return nextDeals;
    });

    if (deal) {
      addActivity({
        type: 'deal',
        content: `Deleted deal "${deal.name}" valued at ${formatCurrency(deal.value)}`,
        contactId: deal.contactId,
      });
      addNotification(`Deleted deal "${deal.name}"`, 'deal');
    }
  };

  // Helper: Update contact's value based on sum of Won and active deals
  const updateContactValue = (contactId: string, allDeals: Deal[]) => {
    const contactDeals = allDeals.filter(d => d.contactId === contactId);
    const totalValue = contactDeals
      .filter(d => d.stage !== 'Lost')
      .reduce((sum, d) => sum + d.value, 0);

    setContacts(prev =>
      prev.map(c => {
        if (c.id === contactId) {
          return { ...c, value: totalValue };
        }
        return c;
      })
    );
  };

  // Task operations
  const addTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: `t_${Date.now()}`,
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);

    // Log Activity & Notification
    addActivity({
      type: 'task',
      content: `Created new task: "${newTask.title}" (Priority: ${newTask.priority})`,
    });
    addNotification(`Created task: "${newTask.title}"`, 'task');
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === taskId) {
          const completed = !t.completed;
          addActivity({
            type: 'task',
            content: `Task "${t.title}" marked as ${completed ? 'completed' : 'incomplete'}`,
          });
          addNotification(`Task "${t.title}" marked as ${completed ? 'completed' : 'incomplete'}`, 'task');
          return { ...t, completed };
        }
        return t;
      })
    );
  };

  const deleteTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    if (task) {
      addNotification(`Deleted task: "${task.title}"`, 'task');
    }
  };

  // Activity operations
  const addActivity = (activityData: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activityData,
      id: `a_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  return (
    <CRMContext.Provider
      value={{
        contacts,
        deals,
        tasks,
        activities,
        currentView,
        activeContactId,
        theme,
        currency,
        globalSearch,
        notifications,
        isAuthenticated,
        user,
        users,
        setCurrentView,
        setActiveContactId,
        setTheme,
        setCurrency,
        setGlobalSearch,
        clearUnreadNotifications,
        formatCurrency,
        login,
        logout,
        registerUser,
        addContact,
        updateContact,
        deleteContact,
        addNoteToContact,
        addDeal,
        updateDealStage,
        updateDeal,
        deleteDeal,
        addTask,
        toggleTaskComplete,
        deleteTask,
        addActivity,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
};
