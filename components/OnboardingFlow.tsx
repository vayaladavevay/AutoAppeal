
import React, { useState, useRef } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  ChevronRight, 
  Scale, 
  ShieldCheck, 
  Check, 
  BrainCircuit,
  Zap,
  Image as ImageIcon,
  PenTool,
  Plus,
  Trash2
} from 'lucide-react';
import { ClinicProfile } from '../types';

interface OnboardingFlowProps {
  onComplete: (profile: ClinicProfile) => void;
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<ClinicProfile>({
    name: '',
    npi: '',
    taxId: '',
    returnFax: '',
    address: '',
    metadata: {},
    preferences: {
      appealTone: 'professional',
      defaultEvidence: ['soap_notes']
    }
  });
  
  const [baaSigned, setBaaSigned] = useState(false);
  const [baaName, setBaaName] = useState('');
  const [newMetaKey, setNewMetaKey] = useState('');
  const [newMetaValue, setNewMetaValue] = useState('');

  const logoInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);

  const isStepValid = () => {
    switch(step) {
      case 1: return profile.name.length > 3 && profile.npi.length === 10 && profile.taxId.length >= 9;
      case 2: return baaSigned && baaName.length > 3;
      case 3: return profile.logoData !== undefined && profile.signatureData !== undefined;
      case 4: return true; // AI Prefs
      case 5: return true; // Success
      default: return true;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'sig') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (type === 'logo') setProfile({ ...profile, logoData: base64 });
        else setProfile({ ...profile, signatureData: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const addMetadata = () => {
    if (newMetaKey && newMetaValue) {
      setProfile({
        ...profile,
        metadata: { ...profile.metadata, [newMetaKey]: newMetaValue }
      });
      setNewMetaKey('');
      setNewMetaValue('');
    }
  };

  const removeMetadata = (key: string) => {
    const next = { ...profile.metadata };
    delete next[key];
    setProfile({ ...profile, metadata: next });
  };

  const nextStep = () => {
    if (isStepValid()) setStep(step + 1);
  };
  const prevStep = () => setStep(step - 1);

  const handleFinish = () => {
    if (isStepValid()) onComplete(profile);
  };

  const steps = [
    { id: 1, name: 'Identity', icon: Building2 },
    { id: 2, name: 'Compliance', icon: Scale },
    { id: 3, name: 'Branding', icon: ImageIcon },
    { id: 4, name: 'AI Vibe', icon: BrainCircuit },
    { id: 5, name: 'Launch', icon: ShieldCheck }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
      <div className="mb-16">
        <div className="flex items-center justify-between relative px-4">
          <div className="absolute top-6 left-10 right-10 h-0.5 bg-slate-100 -z-10"></div>
          {steps.map((s, i) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center group">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 transform ${step === s.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-110' : step > s.id ? 'bg-green-500 text-white shadow-lg shadow-green-100' : 'bg-white border-2 border-slate-200 text-slate-400'}`}>
                {step > s.id ? <Check className="w-6 h-6" /> : <s.icon className={`w-5 h-5 ${step === s.id ? 'animate-pulse' : ''}`} />}
              </div>
              <span className={`mt-4 text-[9px] font-black uppercase tracking-widest ${step >= s.id ? 'text-slate-900' : 'text-slate-400'}`}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[48px] shadow-2xl border border-slate-200 overflow-hidden min-h-[600px] flex flex-col">
        <div className="flex-grow p-8 md:p-14">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Practice Registry</h2>
              <p className="text-slate-500 mb-10 text-lg font-medium">Professional identifiers required for legal claim advocacy.</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Practice Legal Name</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" placeholder="e.g. City General Orthopedics" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Practice Address</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" placeholder="123 Medical Dr, Suite 100" value={profile.address} onChange={(e) => setProfile({...profile, address: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">NPI Number</label>
                  <input type="text" maxLength={10} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" placeholder="10 Digits" value={profile.npi} onChange={(e) => setProfile({...profile, npi: e.target.value.replace(/\D/g, '')})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tax ID (TIN/EIN)</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" placeholder="XX-XXXXXXX" value={profile.taxId} onChange={(e) => setProfile({...profile, taxId: e.target.value})} />
                </div>
              </div>

              <div className="mt-12 pt-10 border-t border-slate-100">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">Additional Identifiers</h3>
                <div className="space-y-4">
                  {Object.entries(profile.metadata).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                      <div>
                        <span className="text-[10px] font-black uppercase text-slate-400 mr-4">{k}</span>
                        <span className="font-bold text-slate-900">{v}</span>
                      </div>
                      <button onClick={() => removeMetadata(k)} className="text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <div className="grid grid-cols-3 gap-4">
                    <input className="col-span-1 px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-bold" placeholder="Label (e.g. Taxonomy)" value={newMetaKey} onChange={e => setNewMetaKey(e.target.value)} />
                    <input className="col-span-1 px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm font-bold" placeholder="Value" value={newMetaValue} onChange={e => setNewMetaValue(e.target.value)} />
                    <button onClick={addMetadata} className="col-span-1 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center hover:bg-blue-600 transition-all">
                      <Plus className="w-4 h-4 mr-2" /> Add Identifier
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Compliance Execution</h2>
              <p className="text-slate-500 mb-10">Secure BAA framework for clinical processing.</p>
              <div className="bg-slate-950 rounded-3xl p-8 h-64 overflow-y-auto mb-10 text-[12px] text-slate-400 font-mono leading-relaxed border border-slate-800 shadow-inner">
                <p className="text-blue-400 font-black mb-6 text-center border-b border-slate-800 pb-4 tracking-widest uppercase">Business Associate Agreement</p>
                <p className="mb-4">This Agreement is between ${profile.name || '[Clinic]'} and AutoAppeal Inc.</p>
                <p className="mb-4 text-white font-bold underline">Stateless Policy:</p>
                <p className="mb-4">All Patient Health Information (PHI) is processed strictly in ephemeral RAM. AutoAppeal agrees to zero persistent retention of patient records.</p>
                <p className="opacity-50 italic">...Full legal document continues...</p>
              </div>
              <div className="space-y-8 bg-slate-50 p-8 rounded-3xl border border-slate-200">
                <div className="flex items-start space-x-4">
                  <input type="checkbox" id="baa-check" className="mt-1 w-6 h-6 text-blue-600 border-slate-300 rounded-lg" checked={baaSigned} onChange={(e) => setBaaSigned(e.target.checked)} />
                  <label htmlFor="baa-check" className="text-sm font-bold text-slate-700 leading-snug cursor-pointer">I authorize AutoAppeal to process claims under this BAA framework.</label>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Digital Authorized Signature</label>
                  <input type="text" className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-serif italic text-2xl shadow-sm" placeholder="Type your name to sign" value={baaName} onChange={(e) => setBaaName(e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Branding & Assets</h2>
              <p className="text-slate-500 mb-12">Upload practice assets for formal letterhead generation.</p>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Letterhead Logo</label>
                  <div 
                    onClick={() => logoInputRef.current?.click()}
                    className={`h-48 border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center cursor-pointer transition-all ${profile.logoData ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-blue-400 bg-slate-50'}`}
                  >
                    <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                    {profile.logoData ? (
                      <img src={profile.logoData} className="h-32 object-contain rounded-xl" alt="Logo Preview" />
                    ) : (
                      <div className="flex flex-col items-center opacity-30">
                        <ImageIcon className="w-12 h-12 mb-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Upload High-Res Logo</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Physician Digital Signature</label>
                  <div 
                    onClick={() => sigInputRef.current?.click()}
                    className={`h-48 border-2 border-dashed rounded-[32px] flex flex-col items-center justify-center cursor-pointer transition-all ${profile.signatureData ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-blue-400 bg-slate-50'}`}
                  >
                    <input type="file" ref={sigInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'sig')} />
                    {profile.signatureData ? (
                      <img src={profile.signatureData} className="h-32 object-contain" alt="Signature Preview" />
                    ) : (
                      <div className="flex flex-col items-center opacity-30">
                        <PenTool className="w-12 h-12 mb-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Upload Signed Asset</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">AI Calibration</h2>
              <p className="text-slate-500 mb-12">Fine-tune the advocacy engine's persona.</p>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { id: 'professional', label: 'Balanced Professional', desc: 'Standard clinical compliance tone.' },
                  { id: 'aggressive', label: 'Policy Aggressive', desc: 'Strict legal & regulatory citation focus.' },
                  { id: 'peer-to-peer', label: 'Peer-to-Peer MD', desc: 'Clinical doctor-to-doctor logic.' }
                ].map(tone => (
                  <button 
                    key={tone.id} 
                    onClick={() => setProfile({...profile, preferences: {...profile.preferences, appealTone: tone.id as any}})}
                    className={`p-6 rounded-[24px] border-2 text-left transition-all ${profile.preferences.appealTone === tone.id ? 'border-blue-600 bg-blue-50 shadow-lg' : 'border-slate-100 hover:border-slate-200'}`}
                  >
                    <p className="font-black text-slate-900 mb-1">{tone.label}</p>
                    <p className="text-xs text-slate-500 font-medium">{tone.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="p-8 md:p-20 text-center animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="w-24 h-24 bg-green-50 rounded-[40px] flex items-center justify-center mx-auto mb-10 shadow-inner">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">System Ready.</h2>
              <p className="text-slate-500 max-w-md mx-auto mb-12 text-lg font-medium leading-relaxed">Identity synchronized. Branding active. Compliance locked. Let's recover your revenue.</p>
            </div>
          )}
        </div>

        <div className="bg-slate-50 p-10 flex justify-between border-t border-slate-200">
          <button onClick={prevStep} disabled={step === 1} className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all ${step === 1 ? 'opacity-20 pointer-events-none' : 'text-slate-500 hover:text-slate-900 hover:bg-white'}`}>Back</button>
          {step < 5 ? (
            <button onClick={nextStep} disabled={!isStepValid()} className="bg-slate-900 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] hover:bg-blue-600 transition-all shadow-xl disabled:opacity-20 flex items-center">Continue <ChevronRight className="ml-2 w-4 h-4" /></button>
          ) : (
            <button onClick={handleFinish} className="bg-blue-600 text-white px-16 py-6 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-blue-700 transition-all shadow-2xl transform hover:scale-105">Activate Command Center</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
