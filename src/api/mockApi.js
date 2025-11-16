// Mock API to replace Base44 SDK
// This provides the same interface as Base44 but uses local storage and mock data

// Helper to simulate API delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Initialize local storage with mock data if not exists
const initMockData = () => {
  if (!localStorage.getItem('mindverse_workers')) {
    localStorage.setItem('mindverse_workers', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_tasks')) {
    localStorage.setItem('mindverse_tasks', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_modules')) {
    localStorage.setItem('mindverse_modules', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_arbiters')) {
    localStorage.setItem('mindverse_arbiters', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_cases')) {
    localStorage.setItem('mindverse_cases', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_migrations')) {
    localStorage.setItem('mindverse_migrations', JSON.stringify([]));
  }
  if (!localStorage.getItem('mindverse_proposals')) {
    localStorage.setItem('mindverse_proposals', JSON.stringify([]));
  }
};

initMockData();

// Generic entity handler
const createEntityHandler = (storageKey, defaultFields = {}) => ({
  list: async (sortBy = '-created_date') => {
    await delay();
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Simple sorting
    if (sortBy) {
      const [field, order] = sortBy.startsWith('-') 
        ? [sortBy.slice(1), 'desc'] 
        : [sortBy, 'asc'];
      
      items.sort((a, b) => {
        const aVal = a[field] || 0;
        const bVal = b[field] || 0;
        return order === 'desc' ? bVal - aVal : aVal - bVal;
      });
    }
    
    return items;
  },
  
  get: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return items.find(item => item.id === id) || null;
  },
  
  create: async (data) => {
    await delay();
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const newItem = {
      id: `mv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...defaultFields,
      ...data,
      created_date: new Date().toISOString(),
      updated_date: new Date().toISOString(),
    };
    items.push(newItem);
    localStorage.setItem(storageKey, JSON.stringify(items));
    return newItem;
  },
  
  update: async (id, data) => {
    await delay();
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const index = items.findIndex(item => item.id === id);
    if (index === -1) {
      throw new Error(`Item with id ${id} not found`);
    }
    items[index] = {
      ...items[index],
      ...data,
      updated_date: new Date().toISOString(),
    };
    localStorage.setItem(storageKey, JSON.stringify(items));
    return items[index];
  },
  
  delete: async (id) => {
    await delay();
    const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(storageKey, JSON.stringify(filtered));
    return { success: true };
  },
  
  filter: async (filters = {}, limit = 100) => {
    await delay();
    let items = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    // Simple filtering
    Object.keys(filters).forEach(key => {
      items = items.filter(item => {
        const value = item[key];
        const filterValue = filters[key];
        if (typeof filterValue === 'object' && filterValue !== null) {
          // Handle complex filters
          if (filterValue.$in) {
            return filterValue.$in.includes(value);
          }
          if (filterValue.$gte) {
            return value >= filterValue.$gte;
          }
          if (filterValue.$lte) {
            return value <= filterValue.$lte;
          }
        }
        return value === filterValue;
      });
    });
    
    return items.slice(0, limit);
  },
});

// Entities
export const AIWorker = createEntityHandler('mindverse_workers', {
  is_active: true,
  stake_amount: 0,
  total_earnings: 0,
  reliability: 100,
  model_types: [],
  supported_tasks: [],
});

export const AITask = createEntityHandler('mindverse_tasks', {
  status: 'pending',
  task_type: 'analysis',
  requester: '',
  assigned_worker: null,
  bounty: 0,
  result: null,
});

export const HumanArbiter = createEntityHandler('mindverse_arbiters', {
  reputation: 0,
  total_cases: 0,
  successful_resolutions: 0,
  is_active: true,
});

export const ArbitrationCase = createEntityHandler('mindverse_cases', {
  status: 'open',
  task_id: null,
  requester: '',
  worker: null,
  arbiter: null,
  resolution: null,
});

export const AIModule = createEntityHandler('mindverse_modules', {
  is_active: true,
  total_earnings: 0,
  usage_count: 0,
  module_type: 'custom',
  version: '1.0.0',
});

export const Migration = createEntityHandler('mindverse_migrations', {
  status: 'pending',
  from_chain: 'ethereum',
  to_chain: 'polygon',
  amount: 0,
});

export const MigrationProposal = createEntityHandler('mindverse_proposals', {
  status: 'active',
  votes_for: 0,
  votes_against: 0,
  description: '',
});

export const NetworkStats = {
  get: async () => {
    await delay();
    const workers = JSON.parse(localStorage.getItem('mindverse_workers') || '[]');
    const tasks = JSON.parse(localStorage.getItem('mindverse_tasks') || '[]');
    const modules = JSON.parse(localStorage.getItem('mindverse_modules') || '[]');
    
    return {
      total_workers: workers.length,
      active_workers: workers.filter(w => w.is_active).length,
      total_tasks: tasks.length,
      completed_tasks: tasks.filter(t => t.status === 'completed').length,
      total_modules: modules.length,
      total_stake: workers.reduce((sum, w) => sum + (w.stake_amount || 0), 0),
      total_earnings: workers.reduce((sum, w) => sum + (w.total_earnings || 0), 0),
    };
  },
};

// Auth mock
export const User = {
  isAuthenticated: async () => {
    await delay(100);
    return !!localStorage.getItem('mindverse_user');
  },
  
  me: async () => {
    await delay(100);
    const user = localStorage.getItem('mindverse_user');
    return user ? JSON.parse(user) : null;
  },
  
  login: async (email, password) => {
    await delay(500);
    // Mock login - in real app, this would call your auth API
    const user = {
      id: 'user_1',
      email: email || 'user@mindverse.ai',
      name: 'MindVerse User',
    };
    localStorage.setItem('mindverse_user', JSON.stringify(user));
    return user;
  },
  
  logout: async () => {
    await delay(100);
    localStorage.removeItem('mindverse_user');
    return { success: true };
  },
};

