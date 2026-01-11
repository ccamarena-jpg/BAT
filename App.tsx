
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import NewAuditForm from './components/NewAuditForm';
import HistoryView from './components/HistoryView';
import Login from './components/Login';
import RouteView from './components/RouteView';
import RouteManager from './components/RouteManager';
import StoreCatalog from './components/StoreCatalog';
import { POSAudit, User, Route, AssignedStore, StoreMaster } from './types';

const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Administrador Central', role: 'admin' },
  { id: 'u2', name: 'Carlos Auditor', role: 'auditor' },
  { id: 'u3', name: 'Ana Trade', role: 'auditor' },
];

const INITIAL_MASTER_STORES: StoreMaster[] = [
  { id: 's1', name: 'Oxxo 1', address: 'Av. Siempre Viva 742', channel: 'Conveniencia', city: 'Lima' },
  { id: 's2', name: 'Tambo 2', address: 'Calle Falsa 123', channel: 'Conveniencia', city: 'Lima' },
];

// Ruta solicitada para Carlos (u2) el 12 de enero
const INITIAL_ROUTES: Route[] = [
  {
    id: 'r-demo-1',
    userId: 'u2',
    date: '2024-01-12',
    stores: [
      { id: 's1', name: 'Oxxo 1', address: 'Av. Siempre Viva 742', channel: 'Conveniencia', city: 'Lima', completed: false },
      { id: 's2', name: 'Tambo 2', address: 'Calle Falsa 123', channel: 'Conveniencia', city: 'Lima', completed: false },
    ]
  }
];

const App: React.FC = () => {
  const [availableUsers, setAvailableUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('pos_available_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('pos_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'route' | 'history' | 'admin' | 'catalog'>('dashboard');
  
  const [audits, setAudits] = useState<POSAudit[]>(() => {
    const saved = localStorage.getItem('pos_audits');
    return saved ? JSON.parse(saved) : [];
  });

  const [routes, setRoutes] = useState<Route[]>(() => {
    const saved = localStorage.getItem('pos_routes');
    // Si no hay rutas guardadas, cargamos la ruta de ejemplo solicitada
    return saved ? JSON.parse(saved) : INITIAL_ROUTES;
  });

  const [masterStores, setMasterStores] = useState<StoreMaster[]>(() => {
    const saved = localStorage.getItem('pos_master_stores');
    // Si no hay tiendas, cargamos las de ejemplo (Oxxo 1, Tambo 2)
    return saved ? JSON.parse(saved) : INITIAL_MASTER_STORES;
  });

  const [auditingStore, setAuditingStore] = useState<AssignedStore | null>(null);

  useEffect(() => {
    localStorage.setItem('pos_available_users', JSON.stringify(availableUsers));
  }, [availableUsers]);

  useEffect(() => {
    localStorage.setItem('pos_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('pos_audits', JSON.stringify(audits));
  }, [audits]);

  useEffect(() => {
    localStorage.setItem('pos_routes', JSON.stringify(routes));
  }, [routes]);

  useEffect(() => {
    localStorage.setItem('pos_master_stores', JSON.stringify(masterStores));
  }, [masterStores]);

  const handleLogin = (user: User) => {
    if (!availableUsers.find(u => u.id === user.id)) {
      setAvailableUsers([...availableUsers, user]);
    }
    setCurrentUser(user);
    setActiveTab(user.role === 'admin' ? 'dashboard' : 'route');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuditingStore(null);
  };

  const handleSaveAudit = (newAudit: POSAudit) => {
    setAudits([newAudit, ...audits]);
    
    // Update route status if it was from a route
    if (newAudit.storeId && currentUser) {
      setRoutes(prev => prev.map(r => {
        if (r.userId === currentUser.id) {
          return {
            ...r,
            stores: r.stores.map(s => s.id === newAudit.storeId ? { ...s, completed: true, auditId: newAudit.id } : s)
          };
        }
        return r;
      }));
    }
    
    setAuditingStore(null);
    setActiveTab('history');
  };

  const handleAuditFromRoute = (store: AssignedStore) => {
    setAuditingStore(store);
  };

  const handleSaveRoute = (newRoute: Route) => {
    setRoutes(prev => {
      const filtered = prev.filter(r => r.userId !== newRoute.userId);
      return [...filtered, newRoute];
    });
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} availableUsers={availableUsers} />;
  }

  // Intercept normal tab rendering if we are in the middle of an audit
  if (auditingStore) {
    return (
      <Layout activeTab="route" onTabChange={setActiveTab} user={currentUser} onLogout={handleLogout}>
        <NewAuditForm 
          onSave={handleSaveAudit} 
          user={currentUser} 
          prefillStore={auditingStore} 
          onCancel={() => setAuditingStore(null)}
        />
      </Layout>
    );
  }

  const userRoute = routes.find(r => r.userId === currentUser.id);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard audits={audits} />;
      case 'route':
        return <RouteView route={userRoute} onAuditStore={handleAuditFromRoute} />;
      case 'history':
        return <HistoryView audits={audits} />;
      case 'catalog':
        return currentUser.role === 'admin' ? (
          <StoreCatalog stores={masterStores} onUpdateStores={setMasterStores} />
        ) : <Dashboard audits={audits} />;
      case 'admin':
        return currentUser.role === 'admin' ? (
          <RouteManager 
            users={availableUsers} 
            existingRoutes={routes} 
            onSaveRoute={handleSaveRoute} 
            masterStores={masterStores}
          />
        ) : <Dashboard audits={audits} />;
      default:
        return <Dashboard audits={audits} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab} user={currentUser} onLogout={handleLogout}>
      {renderContent()}
    </Layout>
  );
};

export default App;
