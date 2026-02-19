
import React, { useState } from 'react';
import { 
  Check, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Building2, 
  Users, 
  HelpCircle, 
  Loader2, 
  Send, 
  X, 
  Lock, 
  Star, 
  CreditCard, 
  TrendingUp, 
  Shield, 
  FileText, 
  Activity, 
  Target, 
  Globe, 
  Scale 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { initiateProfessionalTrial } from '../services/stripeService';
import { useNotification } from '../App';

const PricingPage: React.FC = () => {
  const { notify } = useNotification();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [showEnterpriseForm, setShowEnterpriseForm] = useState(false);
  const [enterpriseData, setEnterpriseData] = useState({ name: '', email: '', org: '', message: '' });
  const [isSubmittingEnterprise, setIsSubmittingEnterprise] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handleAction = async (plan: any) => {
    // Institutional (Enterprise) Plan -> Sales Contact Form
    if (plan.name === 'Institutional MSO') {
      setShowEnterpriseForm(true);
      return;
    }

    // Clinical Growth (Professional) Plan -> Stripe 14-Day Trial Initiation
    if (plan.name === 'Clinical Growth') {
      setLoadingPlan('Clinical Growth');
      try {
        await initiateProfessionalTrial(billingCycle);
      } catch (err) {
        notify('Payment gateway connection timed out. Please try again.', 'error');
      } finally {
        setLoadingPlan(null);
      }
      return;
    }
  };

  const handleEnterpriseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingEnterprise(true);
    // Simulate CRM submission delay
    await new Promise(r => setTimeout(r, 2000));
    setIsSubmittingEnterprise(false);
    setShowEnterpriseForm(false);
    notify('Institutional inquiry queued. A security consultant will reach out shortly.', 'success');
  };

  const plans = [
    {
      name: "Clinical Growth",
      description: "The gold standard for surgical centers and specialized medical practices.",
      price: billingCycle === 'monthly' ? "$249" : "$199",
      setup: billingCycle === 'monthly' ? "/ month" : "/ mo, billed annually",
      roi: "Recover $15k+ / mo",
      features: [
        "14-Day Zero-Risk Trial",
        "Unlimited AI-Generated Appeals",
        "Priority Fax Gateway Access",
        "MD-to-MD Persuasion Logic",
        "Team Dashboard (Up to 10 Seats)",
        "Real-time Recovery Analytics",
        "Full BAA Compliance Pack"
      ],
      button: "Start 14-Day Free Trial",
      highlight: true,
      icon: TrendingUp
    },
    {
      name: "Institutional MSO",
      description: "Customized solutions for health systems and large billing groups.",
      price: "Custom",
      setup: "Volume-Based Pricing",
      roi: "Enterprise Recovery",
      features: [
        "Direct EHR & HL7 Integrations",
        "Custom Payer Policy Logic Engine",
        "SAML / SSO Identity Security",
        "Dedicated Customer Success Lead",
        "Quarterly Security & HIPAA Audits",
        "Multi-NPI Organization Support",
        "High-Volume Batch Processing"
      ],
      button: "Contact Sales",
      highlight: false,
      icon: Building2
    }
  ];

  return (
    <div className="bg-white min-h-screen selection:bg-blue-100 font-sans">
      {/* Enterprise Inquiry Modal */}
      {showEnterpriseForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[48px] p-8 md:p-14 w-full max-w-2xl shadow-2xl relative overflow-hidden border border-slate-200">
            <div className="absolute top-0 right-0 p-8">
              <button onClick={() => setShowEnterpriseForm(false)} className="text-slate-400 hover:text-slate-900 transition-colors p-2">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="max-w-md">
              <div className="bg-blue-600/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8">
                <Building2 className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Institutional Inquiry</h2>
              <p className="text-slate-500 font-medium mb-12 text-lg">Scale your recovery logic across your entire medical system.</p>
              
              <form onSubmit={handleEnterpriseSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Contact Name</label>
                    <input required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all outline-none font-medium" placeholder="Clinical Director" value={enterpriseData.name} onChange={e => setEnterpriseData({...enterpriseData, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Work Email</label>
                    <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all outline-none font-medium" placeholder="admin@hospital.org" value={enterpriseData.email} onChange={e => setEnterpriseData({...enterpriseData, email: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Organization</label>
                  <input required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all outline-none font-medium" placeholder="e.g. Northeast Health Alliance" value={enterpriseData.org} onChange={e => setEnterpriseData({...enterpriseData, org: e.target.value})} />
                </div>
                <button type="submit" disabled={isSubmittingEnterprise} className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-xl hover:bg-blue-600 transition-all shadow-2xl disabled:opacity-30 flex items-center justify-center">
                  {isSubmittingEnterprise ? <Loader2 className="w-7 h-7 animate-spin" /> : <><Send className="w-6 h-6 mr-3" /> Request Information</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <section className="pt-32 pb-20 text-center px-6 relative overflow-hidden bg-slate-50/50">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-40">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100 rounded-full blur-[140px]"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-100 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.3em] mb-10 shadow-xl shadow-blue-200">
            <Target className="w-4 h-4 mr-1" />
            <span>ROI-Focused Recovery</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]">Plans for <span className="text-blue-600 underline decoration-blue-100">Practice Growth.</span></h1>
          <p className="text-xl md:text-2xl text-slate-500 mb-16 font-medium max-w-3xl mx-auto leading-relaxed italic">
            "Professional software for professional practices. Recover thousands in revenue with our automated advocacy engine."
          </p>
          
          <div className="inline-flex items-center space-x-2 bg-white p-2 rounded-[32px] mb-12 border border-slate-200 shadow-2xl shadow-slate-100">
            <button onClick={() => setBillingCycle('monthly')} className={`px-12 py-5 rounded-[24px] transition-all text-sm font-black tracking-widest uppercase ${billingCycle === 'monthly' ? 'bg-slate-900 shadow-lg text-white' : 'text-slate-400 hover:text-slate-600'}`}>Monthly</button>
            <button onClick={() => setBillingCycle('yearly')} className={`px-12 py-5 rounded-[24px] transition-all text-sm font-black tracking-widest uppercase ${billingCycle === 'yearly' ? 'bg-slate-900 shadow-lg text-white' : 'text-slate-400 hover:text-slate-600'}`}>Yearly (-20%)</button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-40">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {plans.map((plan, i) => (
            <div key={i} className={`relative flex flex-col rounded-[56px] p-12 transition-all duration-700 ${plan.highlight ? 'bg-slate-950 text-white shadow-[0_50px_120px_rgba(15,23,42,0.3)] scale-105 z-10 border border-slate-800' : 'bg-white border border-slate-200 hover:border-blue-400 hover:shadow-2xl'}`}>
              {plan.highlight && (
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-10 py-3.5 rounded-full text-[11px] font-black uppercase tracking-[0.4em] shadow-2xl flex items-center border-4 border-slate-950">
                  <Star className="w-4 h-4 mr-3 fill-current" /> Recommended
                </div>
              )}
              
              <div className="mb-auto">
                <div className="flex justify-between items-start mb-6">
                  <h3 className={`text-4xl font-black tracking-tighter ${plan.highlight ? 'text-blue-400' : 'text-slate-900'}`}>{plan.name}</h3>
                  <div className={`p-2.5 rounded-2xl ${plan.highlight ? 'bg-blue-400/10 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                </div>
                <p className={`text-lg mb-10 font-medium leading-relaxed ${plan.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{plan.description}</p>
                
                <div className="flex items-baseline mb-6">
                  <span className="text-7xl font-black tracking-tighter">{plan.price}</span>
                  <span className={`ml-4 text-xs font-black uppercase tracking-[0.2em] ${plan.highlight ? 'text-slate-500' : 'text-slate-400'}`}>{plan.setup}</span>
                </div>

                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl mb-12 text-[10px] font-black uppercase tracking-widest ${plan.highlight ? 'bg-blue-400/10 text-blue-300' : 'bg-green-50 text-green-700'}`}>
                  <Activity className="w-3 h-3" />
                  <span>Avg Yield: {plan.roi}</span>
                </div>

                <div className="space-y-6 mb-12">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-5">
                      <div className={`mt-1.5 p-1 rounded-lg ${plan.highlight ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                        <Check className="w-4 h-4 shrink-0" />
                      </div>
                      <span className={`text-base font-semibold tracking-tight ${plan.highlight ? 'text-slate-300' : 'text-slate-700'}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => handleAction(plan)}
                disabled={loadingPlan === plan.name}
                className={`w-full py-7 rounded-[32px] font-black text-2xl text-center flex items-center justify-center transition-all group shadow-2xl ${
                  plan.highlight 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-2 shadow-blue-500/30' 
                  : 'bg-slate-100 text-slate-900 hover:bg-slate-200 hover:-translate-y-1'
                }`}
              >
                {loadingPlan === plan.name ? <Loader2 className="w-8 h-8 animate-spin" /> : <>{plan.button} <ArrowRight className="ml-4 w-7 h-7 group-hover:translate-x-2 transition-transform" /></>}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Clinical Feature Matrix</h2>
            <p className="text-xl text-slate-500 font-medium">Transparency for clinical decision makers.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="py-8 px-4 text-xs font-black uppercase tracking-[0.3em] text-slate-400">Core Architecture</th>
                  <th className="py-8 px-4 text-center font-black text-blue-600">Growth Plan</th>
                  <th className="py-8 px-4 text-center font-black text-slate-900">Institutional MSO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { label: "AI Reasoning Logic", growth: true, mso: true },
                  { label: "Stateless Security Protocol", growth: true, mso: true },
                  { label: "Unlimited Appeal Volume", growth: true, mso: true },
                  { label: "Multi-User Support", growth: true, mso: true },
                  { label: "Custom Medical Policy Mapping", growth: true, mso: true },
                  { label: "Direct EHR Integration", growth: false, mso: true },
                  { label: "SAML/SSO Security", growth: false, mso: true },
                  { label: "Dedicated Success Support", growth: false, mso: true }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-6 px-4 font-bold text-slate-700">{row.label}</td>
                    <td className="py-6 px-4 text-center">{row.growth ? <Check className="w-5 h-5 text-blue-500 mx-auto" /> : <X className="w-5 h-5 text-slate-200 mx-auto" />}</td>
                    <td className="py-6 px-4 text-center">{row.mso ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-slate-200 mx-auto" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Ledger */}
      <section className="py-40 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">Common Questions</h2>
            <p className="text-slate-500 font-medium">Clear answers for healthcare administrators.</p>
          </div>
          <div className="space-y-8">
            {[
              {
                q: "How does the 14-day trial work?",
                a: "You get full access to the Clinical Growth plan immediately. We verify your billing details via Stripe, but no charges are made for the first 14 days. You can cancel at any time with one click in your settings."
              },
              {
                q: "What is 'Stateless Buffer Security'?",
                a: "This is our unique privacy architecture. Patient health information only exists in ephemeral server memory during the generation process. It is never stored on a hard drive or persistent database, eliminating the risk of data leaks."
              },
              {
                q: "Can we integrate with our existing EHR?",
                a: "Yes, EHR integration is available for our Institutional MSO clients. We support major platforms via HL7 and secure API bridges to automate the data intake process entirely."
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-12 rounded-[40px] border border-slate-200 transition-all hover:shadow-xl group">
                <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center tracking-tight leading-tight">
                  <HelpCircle className="w-7 h-7 mr-5 text-blue-600 transition-transform group-hover:rotate-12" />
                  {item.q}
                </h4>
                <p className="text-slate-600 leading-relaxed font-medium pl-12 text-lg">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
