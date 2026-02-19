
import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  Shield, 
  FileText, 
  Activity, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight, 
  Scale, 
  Info, 
  LogOut, 
  User as UserIcon, 
  Bell, 
  CheckCircle, 
  Fingerprint, 
  ShieldCheck, 
  Building2 
} from 'lucide-react';
import MarketingPage from './components/MarketingPage';
import TrustCenterPage from './components/TrustCenterPage';
import DashboardPage from './components/DashboardPage';
import AuthPage from './components/AuthPage';
import OnboardingFlow from './components/OnboardingFlow';
import PricingPage from './components/PricingPage';
import PaymentStatusPage from './components/PaymentStatusPage';
import { User, ClinicProfile, Notification, NotificationType } from './types';

// Notification Context
interface NotificationContextType {
  notify: (message: string, type?: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};

const Toast = ({ notification, onClose }: { notification: Notification; onClose: (id: string) => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(notification.id), 5000);
    return () => clearTimeout(timer);
  }, [notification, onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />
  };

  const bgColors = {
    success: 'bg-white border-green-100 shadow-green-900/5',
    error: 'bg-white border-red-100 shadow-red-900/5',
    info: 'bg-white border-blue-100 shadow-blue-900/5'
  };

  return (
    <div className={`flex items-center p-5 mb-4 rounded-[24px] border-2 shadow-2xl animate-in slide-in-from-right-full duration-300 max-w-sm w-full ${bgColors[notification.type]}`}>
      <div className="mr-4 bg-slate-50 p-2 rounded-xl">{icons[notification.type]}</div>
      <p className="text-sm font-black text-slate-800 flex-1">{notification.message}</p>
      <button onClick={() => onClose(notification.id)} className="ml-3 text-slate-400 hover:text-slate-600 transition-colors">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

const Navbar = ({ user, logout }: { user: User | null, logout: () => void }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-blue-600 p-2 rounded-[14px] shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">AutoAppeal</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8 text-[11px] font-bold uppercase tracking-[0.2em]">
            <Link to="/" className={`${isActive('/') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'} transition-all`}>Solution</Link>
            <Link to="/pricing" className={`${isActive('/pricing') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'} transition-all`}>Pricing</Link>
            <Link to="/trust" className={`${isActive('/trust') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'} transition-all`}>Security</Link>
            
            <div className="h-5 w-px bg-slate-200"></div>

            {user?.isAuthenticated ? (
              <div className="flex items-center space-x-6">
                <Link to="/dashboard" className={`${isActive('/dashboard') ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'} transition-all flex items-center`}>
                  Appeals
                </Link>
                <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Fingerprint className="w-3 h-3 text-slate-400" />
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Stateless</span>
                </div>
                <button onClick={logout} className="text-slate-400 hover:text-red-600 transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-blue-600 transition-all shadow-lg flex items-center">
                Get Started
                <ChevronRight className="ml-1.5 w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2">
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-6 space-y-4 animate-in slide-in-from-top duration-300 shadow-2xl">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-slate-900 font-black uppercase tracking-widest text-sm">Solution</Link>
          <Link to="/pricing" onClick={() => setIsMenuOpen(false)} className="block text-slate-900 font-black uppercase tracking-widest text-sm">Pricing</Link>
          <Link to="/trust" onClick={() => setIsMenuOpen(false)} className="block text-slate-900 font-black uppercase tracking-widest text-sm">Security</Link>
          {user?.isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-blue-600 font-black uppercase tracking-widest text-sm">Appeals</Link>
              <button onClick={() => { logout(); setIsMenuOpen(false); }} className="block w-full text-left text-red-600 font-black uppercase tracking-widest text-sm">Logout</button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block bg-slate-900 text-white p-4 rounded-2xl text-center font-black">Get Started</Link>
          )}
        </div>
      )}
    </nav>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [clinic, setClinic] = useState<ClinicProfile | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('autoappeal_user');
    const savedClinic = localStorage.getItem('autoappeal_clinic');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        if (savedClinic) setClinic(JSON.parse(savedClinic));
      } catch (e) {
        localStorage.clear();
      }
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('autoappeal_user', JSON.stringify(userData));
    notify(`Encrypted Session Active`, 'success');
  };

  const logout = () => {
    setUser(null);
    setClinic(null);
    localStorage.removeItem('autoappeal_user');
    localStorage.removeItem('autoappeal_clinic');
    sessionStorage.removeItem('autoappeal_session_ledger');
    notify('Session Terminated. Context Purged.', 'info');
  };

  const completeOnboarding = (profile: ClinicProfile) => {
    if (user) {
      const updatedUser = { ...user, isOnboarded: true };
      setUser(updatedUser);
      setClinic(profile);
      localStorage.setItem('autoappeal_user', JSON.stringify(updatedUser));
      localStorage.setItem('autoappeal_clinic', JSON.stringify(profile));
      notify('BAA Executed Successfully', 'success');
    }
  };

  const updateClinic = (profile: ClinicProfile) => {
    setClinic(profile);
    localStorage.setItem('autoappeal_clinic', JSON.stringify(profile));
    notify('Identity Profile Synchronized', 'success');
  };

  const notify = useCallback((message: string, type: NotificationType = 'info') => {
    const id = Math.random().toString(36).substring(7);
    setNotifications(prev => [...prev, { id, message, type }]);
  }, []);

  const closeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-white selection:bg-blue-100">
          <Navbar user={user} logout={logout} />
          
          <div className="fixed bottom-8 right-8 z-[200] flex flex-col items-end pointer-events-none">
            {notifications.map(n => (
              <div key={n.id} className="pointer-events-auto">
                <Toast notification={n} onClose={closeNotification} />
              </div>
            ))}
          </div>

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<MarketingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/trust" element={<TrustCenterPage />} />
              <Route path="/success" element={<PaymentStatusPage status="success" />} />
              <Route path="/cancel" element={<PaymentStatusPage status="cancel" />} />
              <Route 
                path="/auth" 
                element={user?.isAuthenticated ? <Navigate to="/dashboard" /> : <AuthPage onAuth={login} />} 
              />
              <Route 
                path="/onboarding" 
                element={
                  !user?.isAuthenticated ? <Navigate to="/auth" /> : 
                  user.isOnboarded ? <Navigate to="/dashboard" /> : 
                  <OnboardingFlow onComplete={completeOnboarding} />
                } 
              />
              <Route 
                path="/dashboard" 
                element={
                  !user?.isAuthenticated ? <Navigate to="/auth" /> : 
                  !user.isOnboarded ? <Navigate to="/onboarding" /> : 
                  <DashboardPage clinic={clinic} onUpdateClinic={updateClinic} />
                } 
              />
            </Routes>
          </main>
          
          <footer className="bg-slate-50 border-t border-slate-200 py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <Activity className="w-6 h-6 text-blue-600" />
                  <span className="text-xl font-black uppercase tracking-tighter">AutoAppeal</span>
                </div>
                <p className="text-slate-500 max-w-sm font-medium leading-relaxed">Stateless clinical advocacy for modern medical practices. No data stored, just revenue recovered.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Security</h4>
                <Link to="/trust" className="block text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Compliance Protocol</Link>
                <Link to="/pricing" className="block text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">Pricing Ledger</Link>
              </div>
              <div className="space-y-4 text-right">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Node Status</h4>
                <div className="flex items-center justify-end text-green-600 space-x-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest">Gateway Operational</span>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-200 text-[10px] font-bold uppercase tracking-[0.4em] text-center text-slate-400">
              &copy; {new Date().getFullYear()} AutoAppeal Clinical Solutions Inc.
            </div>
          </footer>
        </div>
      </HashRouter>
    </NotificationContext.Provider>
  );
};

export default App;
