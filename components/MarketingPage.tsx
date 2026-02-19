
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  Activity, 
  Lock, 
  TrendingUp,
  Fingerprint,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const TrustBadge = ({ icon: Icon, text }: { icon: any, text: string }) => (
  <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 px-4 py-2 rounded-full">
    <Icon className="w-4 h-4 text-blue-600" />
    <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{text}</span>
  </div>
);

const MarketingPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen selection:bg-blue-100 font-sans">
      {/* Professional Centered Hero Section */}
      <section className="relative pt-32 pb-44 overflow-hidden">
        {/* Subtly textured background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px] opacity-20"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-blue-50/40 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-600 text-white px-5 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] mb-12 shadow-xl shadow-blue-100 animate-in fade-in slide-in-from-top-4 duration-700">
            <ShieldCheck className="w-4 h-4" />
            <span>SECURE HIPAA GATEWAY</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black text-slate-900 tracking-tighter leading-[0.85] mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Recover every dollar <br />
            <span className="text-blue-600">your practice earns.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 mb-16 leading-relaxed max-w-3xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Claim appeals are complex and time-consuming. We use AI to <span className="text-slate-900 font-bold underline decoration-blue-200">identify and overturn denials automatically</span>, ensuring you receive your full revenue without the administrative burden.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Link to="/auth" className="w-full sm:w-auto inline-flex items-center justify-center bg-blue-600 text-white px-10 py-6 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-200 group">
              Start Recovering Revenue
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/trust" className="w-full sm:w-auto inline-flex items-center justify-center bg-white border-2 border-slate-200 text-slate-900 px-10 py-6 rounded-2xl font-black text-xl hover:bg-slate-50 transition-all hover:border-slate-400">
              Security Protocol
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-4 animate-in fade-in duration-1000 delay-500">
            <TrustBadge icon={Lock} text="HIPAA Compliant" />
            <TrustBadge icon={Fingerprint} text="Stateless Architecture" />
            <TrustBadge icon={CheckCircle2} text="Clinical-Grade Logic" />
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-32 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 text-blue-400 font-black text-[10px] uppercase tracking-[0.3em]">
                <TrendingUp className="w-4 h-4" />
                <span>Practice Yield Optimization</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
                Efficiency is <br />the new standard.
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed max-w-lg font-medium italic">
                Focus on patient care, not paperwork. AutoAppeal handles the intricate logic of claim advocacy, delivering high-success appeals in seconds.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-8 bg-white/5 rounded-[32px] border border-white/10">
                  <p className="text-4xl font-black text-blue-400">40x</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">Labor ROI</p>
                </div>
                <div className="p-8 bg-white/5 rounded-[32px] border border-white/10">
                  <p className="text-4xl font-black text-indigo-400">&lt;2m</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">Avg. Processing</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-12 rounded-[56px] shadow-2xl">
               <div className="flex justify-between items-center mb-10">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Efficiency Ledger</p>
                  <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase flex items-center">
                    <Sparkles className="w-3 h-3 mr-2" /> AI Optimized
                  </div>
                </div>
                <div className="space-y-12">
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-slate-900 font-black text-lg">Manual Processing</span>
                      <span className="text-slate-400 font-bold">$58.00</span>
                    </div>
                    <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full w-full bg-slate-200"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-blue-600 font-black text-lg">Autonomous Advocacy</span>
                      <span className="text-blue-600 font-bold">$1.85</span>
                    </div>
                    <div className="h-4 w-full bg-blue-50 rounded-full border border-blue-100 overflow-hidden">
                       <div className="h-full w-[4%] bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]"></div>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarketingPage;
