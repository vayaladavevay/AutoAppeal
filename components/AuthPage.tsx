
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  Loader2, 
  ArrowRight, 
  Activity, 
  ShieldAlert, 
  FlaskConical, 
  User as UserIcon,
  Eye,
  EyeOff,
  Check,
  ChevronRight
} from 'lucide-react';
import { User } from '../types';

interface AuthPageProps {
  onAuth: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  
  // Password strength logic
  const [strength, setStrength] = useState(0);
  
  useEffect(() => {
    if (isLogin) return;
    let s = 0;
    if (password.length > 8) s += 1;
    if (/[A-Z]/.test(password)) s += 1;
    if (/[0-9]/.test(password)) s += 1;
    if (/[^A-Za-z0-9]/.test(password)) s += 1;
    setStrength(s);
  }, [password, isLogin]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!isLogin && !agreeToTerms) return;

    setIsLoading(true);
    // Simulate secure enterprise auth delay (OAuth / JWT simulation)
    await new Promise(r => setTimeout(r, 1500));
    
    onAuth({
      id: Math.random().toString(36).substr(2, 9),
      email: email || 'provider@clinic.org',
      isAuthenticated: true,
      isOnboarded: false 
    });
    setIsLoading(false);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo-password-123');
    setIsLogin(true);
    // Directly trigger auth for demo speed
    onAuth({
      id: Math.random().toString(36).substr(2, 9),
      email: demoEmail,
      isAuthenticated: true,
      isOnboarded: true // Demo users are already onboarded
    });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] grid lg:grid-cols-2">
      {/* Left Column: Social Proof & Trust */}
      <div className="hidden lg:flex flex-col justify-center bg-slate-900 p-16 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="flex items-center space-x-3 mb-8">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">AutoAppeal</span>
          </div>
          
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            The HIPAA-safe way to crush insurance denials.
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500/20 p-2 rounded-lg mt-1">
                <ShieldCheck className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-100">SOC-2 Type II Readiness</h4>
                <p className="text-slate-400">Engineered with bank-grade AES-256 encryption and zero-retention logic from day one.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-green-500/20 p-2 rounded-lg mt-1">
                <ShieldAlert className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-green-100">Stateless Architecture</h4>
                <p className="text-slate-400">All sensitive medical data is purged from memory the moment your appeal is faxed.</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-800">
            <p className="italic text-slate-500 text-sm">
              "We recovered $14,000 in denied claims in our first 30 days. It's the most essential tool for independent clinics."
            </p>
            <div className="mt-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-blue-400">SC</div>
              <div>
                <p className="text-sm font-bold">Dr. Sarah Chen</p>
                <p className="text-xs text-slate-500">Chief of Medicine, City General</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Form & Sandbox */}
      <div className="flex flex-col justify-center items-center p-8 lg:p-16 bg-white overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
              {isLogin ? 'Welcome Back' : 'Join Practice'}
            </h1>
            <p className="text-slate-500 font-medium">
              {isLogin ? 'Access your secure billing advocacy dashboard.' : 'Start your 14-day professional trial today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type="email" 
                  required
                  placeholder="name@clinic.org"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                {isLogin && (
                  <button type="button" className="text-[10px] font-bold text-blue-600 hover:underline">Forgot?</button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {!isLogin && password.length > 0 && (
                <div className="mt-3">
                  <div className="flex gap-1 h-1.5 w-full mb-2">
                    {[1, 2, 3, 4].map(idx => (
                      <div 
                        key={idx} 
                        className={`flex-1 rounded-full transition-all duration-500 ${strength >= idx ? (strength <= 2 ? 'bg-orange-400' : 'bg-green-500') : 'bg-slate-100'}`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {strength <= 1 ? 'Weak' : strength === 2 ? 'Medium' : strength === 3 ? 'Strong' : 'Excellent'} Security
                  </p>
                </div>
              )}
            </div>

            {!isLogin && (
              <div className="flex items-start space-x-3 p-1">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    id="terms"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="w-5 h-5 text-blue-600 border-slate-300 rounded-lg focus:ring-blue-500 transition-all cursor-pointer"
                  />
                </div>
                <label htmlFor="terms" className="text-xs text-slate-500 font-medium leading-relaxed cursor-pointer select-none">
                  I agree to the <span className="text-slate-900 font-bold underline">BAA Compliance Protocol</span> and <span className="text-slate-900 font-bold underline">Terms of Service</span>.
                </label>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading || (!isLogin && !agreeToTerms)}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all shadow-xl shadow-slate-100 flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Continue to Dashboard' : 'Create My Account'}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Demo Sandbox Panel */}
          <div className="mt-10 p-6 bg-blue-50/50 rounded-3xl border border-blue-100 relative overflow-hidden group/sandbox">
            <div className="flex items-center space-x-2 text-blue-700 mb-4">
              <FlaskConical className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Clinical Demo Access</span>
            </div>
            
            <div className="space-y-3">
              <button 
                onClick={() => handleDemoLogin('sarah.chen@citygen.org')}
                className="w-full flex items-center justify-between p-3.5 bg-white hover:bg-blue-50 border border-blue-200/50 rounded-2xl text-left transition-all shadow-sm group/btn"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Dr. Sarah Chen</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Medical Director</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover/btn:text-blue-600 transition-all" />
              </button>

              <button 
                onClick={() => handleDemoLogin('mark.miller@orthodirect.com')}
                className="w-full flex items-center justify-between p-3.5 bg-white hover:bg-indigo-50 border border-blue-200/50 rounded-2xl text-left transition-all shadow-sm group/btn"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Mark Miller</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Billing Admin</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover/btn:text-indigo-600 transition-all" />
              </button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setPassword('');
                setEmail('');
              }}
              className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold"
            >
              {isLogin ? "New practice? Register here" : "Already have an account? Sign in"}
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-4 opacity-30 grayscale pointer-events-none">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">HIPAA Cloud Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
