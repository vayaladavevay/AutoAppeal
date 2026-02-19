
import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { 
  FileUp, 
  Send, 
  CheckCircle, 
  CheckCircle2,
  Loader2, 
  FileText, 
  AlertCircle, 
  Pencil, 
  Trash2,
  ShieldCheck,
  ClipboardList,
  Building,
  UploadCloud,
  Lock,
  X,
  RefreshCcw,
  Zap,
  Search,
  Dna,
  BrainCircuit,
  RotateCcw,
  BarChart3,
  ExternalLink,
  Target,
  TrendingUp,
  Scissors,
  Award,
  BookOpen,
  Scale,
  ShieldAlert,
  Gavel,
  History,
  Fingerprint,
  Stethoscope,
  Briefcase,
  ChevronRight,
  Printer,
  ChevronLeft,
  DollarSign,
  Clock,
  Sparkles,
  MapPin,
  FileBadge,
  Settings,
  Plus,
  Image as ImageIcon,
  PenTool
} from 'lucide-react';
import { generateAppeal } from '../services/aiService';
import { AppealGenerationResult, AppealStatus, AppealRecord, ClinicProfile } from '../types';
import { useNotification } from '../App';

interface DashboardPageProps {
  clinic: ClinicProfile | null;
  onUpdateClinic: (profile: ClinicProfile) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ clinic, onUpdateClinic }) => {
  const { notify } = useNotification();
  const [activeTab, setActiveTab] = useState<'editor' | 'history'>('editor');
  const [denialFile, setDenialFile] = useState<File | null>(null);
  const [notesFile, setNotesFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [isFaxing, setIsFaxing] = useState(false);
  const [faxProgress, setFaxProgress] = useState(0);
  const [isShredding, setIsShredding] = useState(false);
  const [generatedAppeal, setGeneratedAppeal] = useState<AppealGenerationResult | null>(null);
  const [editedAppealText, setEditedAppealText] = useState("");
  const [history, setHistory] = useState<AppealRecord[]>([]);
  
  // Profile Management Modal State
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [editProfile, setEditProfile] = useState<ClinicProfile | null>(clinic);
  const [newMetaKey, setNewMetaKey] = useState('');
  const [newMetaValue, setNewMetaValue] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const logoInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedHistory = sessionStorage.getItem('autoappeal_session_ledger');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  useEffect(() => {
    sessionStorage.setItem('autoappeal_session_ledger', JSON.stringify(history));
  }, [history]);

  // Sync edit profile with clinic prop when it opens
  useEffect(() => {
    if (isProfileModalOpen) setEditProfile(clinic);
  }, [isProfileModalOpen, clinic]);

  const fileInputDenial = useRef<HTMLInputElement>(null);
  const fileInputNotes = useRef<HTMLInputElement>(null);

  const processingPhases = [
    { icon: <Search className="w-5 h-5" />, label: "Extracting Payer Indicators..." },
    { icon: <BrainCircuit className="w-5 h-5" />, label: "Identifying Optimal Strategy..." },
    { icon: <Scale className="w-5 h-5" />, label: "Mapping Regulatory Hooks..." },
    { icon: <FileText className="w-5 h-5" />, label: "Generating Final Advocacy..." }
  ];

  const handleProcess = async () => {
    if (!denialFile) {
      notify("Please upload the Denial Letter.", "error");
      return;
    }
    
    setIsProcessing(true);
    setProcessingStep(0);

    const stepsInterval = setInterval(() => {
      setProcessingStep(prev => (prev < 3 ? prev + 1 : prev));
    }, 2000);

    try {
      const result = await generateAppeal(
        `Mock denial content from: ${denialFile.name}`,
        notesFile ? `Mock clinical content from: ${notesFile.name}` : "",
        "Detecting Payer...",
        clinic
      );
      
      clearInterval(stepsInterval);
      setGeneratedAppeal(result);
      
      // Construct rich visual letterhead text
      const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      const dynamicFields = Object.entries(clinic?.metadata || {}).map(([k, v]) => `${k}: ${v}`).join('\n');
      
      const letterhead = `
${clinic?.name}
${clinic?.address}
NPI: ${clinic?.npi} | Tax ID: ${clinic?.taxId}
${dynamicFields}
Return Fax: ${clinic?.returnFax}

DATE: ${date}

RE: CLAIM REFERENCE ${result.claim_ref}
TO: MEDICAL APPEALS DEPARTMENT

----------------------------------------------------------------------
      `;

      const closing = `
Respectfully Submitted,

[PHYSICIAN SIGNATURE ATTACHED]
${clinic?.name}
      `;

      setEditedAppealText(letterhead + "\n" + result.appeal_text + "\n" + closing);
      notify(`Strategy Identified: ${result.advocacy_strategy.label}`, "success");
      
    } catch (err: any) {
      clearInterval(stepsInterval);
      notify(err.message, "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleProfileSave = () => {
    if (editProfile) {
      onUpdateClinic(editProfile);
      setIsProfileModalOpen(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'logo' | 'sig') => {
    const file = e.target.files?.[0];
    if (file && editProfile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (type === 'logo') setEditProfile({ ...editProfile, logoData: base64 });
        else setEditProfile({ ...editProfile, signatureData: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const addMetadata = () => {
    if (newMetaKey && newMetaValue && editProfile) {
      setEditProfile({
        ...editProfile,
        metadata: { ...editProfile.metadata, [newMetaKey]: newMetaValue }
      });
      setNewMetaKey('');
      setNewMetaValue('');
    }
  };

  const removeMetadata = (key: string) => {
    if (editProfile) {
      const next = { ...editProfile.metadata };
      delete next[key];
      setEditProfile({ ...editProfile, metadata: next });
    }
  };

  const executeDataShredder = async () => {
    setIsShredding(true);
    await new Promise(r => setTimeout(r, 1200));
    setGeneratedAppeal(null);
    setDenialFile(null);
    setNotesFile(null);
    setEditedAppealText("");
    setIsShredding(false);
    notify("Session Context Purged.", "info");
  };

  const handleSendFax = async () => {
    if (!generatedAppeal) return;
    setIsFaxing(true);
    setFaxProgress(0);

    const progressInterval = setInterval(() => {
      setFaxProgress(prev => Math.min(prev + 10, 100));
    }, 300);

    try {
      await new Promise(r => setTimeout(r, 3500));
      const newRecord: AppealRecord = {
        id: Math.random().toString(36).substr(2, 9),
        user_id: "demo",
        claim_reference: generatedAppeal.claim_ref,
        insurance_payer: generatedAppeal.payer_name,
        phaxio_id: `phx_${Math.random().toString(36).substr(2, 8)}`,
        status: AppealStatus.FAX_SENT,
        created_at: new Date().toISOString(),
        recovered_amount: 1450.00,
        strategy_label: generatedAppeal.advocacy_strategy.label
      };

      setHistory([newRecord, ...history]);
      clearInterval(progressInterval);
      await executeDataShredder();
      notify("Appeal Transmitted Successfully.", "success");
    } catch (err: any) {
      clearInterval(progressInterval);
      notify("Gateway Connection Error.", "error");
    } finally {
      setIsFaxing(false);
    }
  };

  const totalPages = Math.ceil(history.length / itemsPerPage);
  const currentHistory = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return history.slice(start, start + itemsPerPage);
  }, [history, currentPage]);

  const formatCurrency = (amount?: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Identity Management Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[250] bg-slate-900/40 backdrop-blur-2xl flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[56px] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-12 shadow-2xl relative border border-slate-200">
            <button onClick={() => setIsProfileModalOpen(false)} className="absolute top-10 right-10 p-2 text-slate-400 hover:text-slate-900 transition-all">
              <X className="w-8 h-8" />
            </button>
            
            <div className="flex items-center space-x-6 mb-12">
              <div className="bg-blue-600 p-4 rounded-3xl shadow-xl shadow-blue-100">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-black tracking-tighter text-slate-900">Practice Identity</h2>
                <p className="text-slate-500 font-medium">Manage letterhead assets and professional identifiers.</p>
              </div>
            </div>

            {editProfile && (
              <div className="space-y-12">
                {/* Core Registry */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Practice Legal Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" value={editProfile.name} onChange={(e) => setEditProfile({...editProfile, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Practice Address</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" value={editProfile.address} onChange={(e) => setEditProfile({...editProfile, address: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">NPI Number</label>
                    <input type="text" maxLength={10} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" value={editProfile.npi} onChange={(e) => setEditProfile({...editProfile, npi: e.target.value.replace(/\D/g, '')})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Tax ID (TIN/EIN)</label>
                    <input type="text" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" value={editProfile.taxId} onChange={(e) => setEditProfile({...editProfile, taxId: e.target.value})} />
                  </div>
                </div>

                {/* Assets */}
                <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-slate-100">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Letterhead Logo</label>
                    <div onClick={() => logoInputRef.current?.click()} className="h-40 border-2 border-dashed rounded-3xl flex items-center justify-center cursor-pointer hover:border-blue-400 bg-slate-50 transition-all">
                      <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                      {editProfile.logoData ? <img src={editProfile.logoData} className="h-24 object-contain" /> : <ImageIcon className="w-8 h-8 opacity-20" />}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Digital Signature</label>
                    <div onClick={() => sigInputRef.current?.click()} className="h-40 border-2 border-dashed rounded-3xl flex items-center justify-center cursor-pointer hover:border-blue-400 bg-slate-50 transition-all">
                      <input type="file" ref={sigInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'sig')} />
                      {editProfile.signatureData ? <img src={editProfile.signatureData} className="h-24 object-contain grayscale mix-blend-multiply" /> : <PenTool className="w-8 h-8 opacity-20" />}
                    </div>
                  </div>
                </div>

                {/* Dynamic Metadata */}
                <div className="pt-8 border-t border-slate-100">
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6">Custom Identifiers</h3>
                  <div className="space-y-4">
                    {Object.entries(editProfile.metadata).map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200 animate-in slide-in-from-left-2">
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
                        <Plus className="w-4 h-4 mr-2" /> Add ID
                      </button>
                    </div>
                  </div>
                </div>

                <button onClick={handleProfileSave} className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-blue-700 transition-all transform hover:scale-[1.02]">
                  Update Global Identity
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Shredder Overlay */}
      {isShredding && (
        <div className="fixed inset-0 z-[200] bg-slate-900/98 backdrop-blur-3xl flex flex-col items-center justify-center animate-in fade-in duration-500">
          <Lock className="w-20 h-20 text-red-500 mb-6 animate-pulse" />
          <h2 className="text-xl font-black text-white tracking-widest uppercase">Purging Clinical Data</h2>
        </div>
      )}

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-2xl flex items-center justify-center">
          <div className="max-w-xl w-full p-12 text-center">
            <div className="bg-slate-900 p-8 rounded-[40px] inline-block mb-10 shadow-2xl">
              <Sparkles className="w-16 h-16 text-blue-400 animate-spin mx-auto" style={{ animationDuration: '3s' }} />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">AI Strategy Mapping</h3>
            <p className="text-slate-500 font-medium mb-16 italic">"Determining the most effective advocacy hook..."</p>
            <div className="space-y-4 text-left">
              {processingPhases.map((p, i) => (
                <div key={i} className={`flex items-center space-x-6 p-6 rounded-[32px] transition-all duration-700 ${processingStep === i ? 'bg-slate-900 text-white translate-x-4 shadow-xl' : processingStep > i ? 'bg-slate-50 text-slate-300' : 'opacity-10'}`}>
                  {p.icon}
                  <span className="text-sm font-black uppercase tracking-widest">{p.label}</span>
                  {processingStep > i && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-blue-600/10 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center">
              <ShieldCheck className="w-3 h-3 mr-2" /> HIPAA Peer-Review Gateway
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.8] mb-4">
            Appeal <br /><span className="text-blue-600">Center.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium italic">Autonomous clinical advocacy for medical practices.</p>
        </div>
        <div className="flex p-2 bg-slate-100 rounded-[32px] border border-slate-200">
          <button onClick={() => setActiveTab('editor')} className={`px-10 py-4 rounded-[24px] text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'editor' ? 'bg-slate-900 shadow-xl text-white' : 'text-slate-500 hover:text-slate-900'}`}>Review Claim</button>
          <button onClick={() => setActiveTab('history')} className={`px-10 py-4 rounded-[24px] text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-slate-900 shadow-xl text-white' : 'text-slate-500 hover:text-slate-900'}`}>Claim History</button>
        </div>
      </div>

      {activeTab === 'editor' ? (
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Intake Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            {/* Interactive Identity Card */}
            <div 
              onClick={() => setIsProfileModalOpen(true)}
              className="group bg-slate-950 text-white p-8 rounded-[48px] shadow-2xl relative overflow-hidden cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] border border-slate-800"
            >
               <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Settings className="w-8 h-8 text-blue-400 animate-spin-slow" />
               </div>
               <div className="absolute -bottom-10 -right-10 p-6 opacity-10">
                 <Building className="w-32 h-32" />
               </div>
               
               <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-6 flex items-center">
                 <Fingerprint className="w-3 h-3 mr-2" /> Active Provider Node
               </p>
               
               <h3 className="text-2xl font-black mb-1 group-hover:text-blue-400 transition-colors">{clinic?.name}</h3>
               <p className="text-xs text-slate-400 mb-8 font-medium">NPI: {clinic?.npi} | TIN: {clinic?.taxId}</p>
               
               <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-2 bg-white/5 px-3 py-2 rounded-xl border border-white/10 max-w-[70%]">
                   <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                   <span className="text-[9px] font-bold text-slate-300 truncate">{clinic?.address}</span>
                 </div>
                 <div className="bg-blue-600/20 text-blue-400 p-2 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                   Manage
                 </div>
               </div>
            </div>

            <div className="bg-white p-10 rounded-[56px] shadow-sm border border-slate-200 relative overflow-hidden">
              <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 mb-10">Evidence Intake</h3>
              <div className="space-y-6 mb-10">
                <div onClick={() => fileInputDenial.current?.click()} className={`group w-full border-4 border-dashed rounded-[40px] p-10 text-center transition-all cursor-pointer ${denialFile ? 'border-blue-500 bg-blue-50/30' : 'border-slate-100 hover:border-blue-400 bg-slate-50/50'}`}>
                  <input type="file" ref={fileInputDenial} className="hidden" accept=".pdf" onChange={(e) => setDenialFile(e.target.files?.[0] || null)} />
                  {denialFile ? (
                    <div className="flex flex-col items-center animate-in zoom-in duration-300">
                      <CheckCircle2 className="w-10 h-10 text-blue-500 mb-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 truncate w-full px-2">{denialFile.name}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center opacity-40">
                      <FileUp className="w-12 h-12 mb-4 text-slate-300" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Payer Denial (PDF)</span>
                    </div>
                  )}
                </div>
                <div onClick={() => fileInputNotes.current?.click()} className={`group w-full border-2 border-dashed rounded-[40px] p-8 text-center transition-all cursor-pointer ${notesFile ? 'border-green-500 bg-green-50/30' : 'border-slate-100 hover:border-slate-300 bg-slate-50/20'}`}>
                  <input type="file" ref={fileInputNotes} className="hidden" accept=".pdf,.txt" onChange={(e) => setNotesFile(e.target.files?.[0] || null)} />
                  {notesFile ? (
                    <div className="flex flex-col items-center animate-in zoom-in duration-300">
                      <CheckCircle2 className="w-8 h-8 text-green-500 mb-3" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 truncate w-full px-2">{notesFile.name}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center opacity-40">
                      <ClipboardList className="w-8 h-8 mb-3 text-slate-300" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Clinical Notes (Optional)</span>
                    </div>
                  )}
                </div>
              </div>
              <button onClick={handleProcess} disabled={!denialFile || isProcessing} className="w-full bg-slate-900 text-white py-8 rounded-[32px] font-black text-xl hover:bg-blue-600 transition-all shadow-2xl disabled:opacity-10 flex items-center justify-center group">
                Start Strategy Analysis
                <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Result Terminal */}
          <div className="lg:col-span-8">
            {generatedAppeal ? (
              <div className="space-y-8 animate-in slide-in-from-bottom-12 duration-1000">
                {/* AI Rationale Block */}
                <div className="bg-blue-600 text-white p-10 rounded-[48px] shadow-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
                      <BrainCircuit className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 mb-1">AI-Selected Strategy</p>
                      <h3 className="text-3xl font-black tracking-tight">{generatedAppeal.advocacy_strategy.label}</h3>
                    </div>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60 mb-1">Success Confidence</p>
                    <p className="text-3xl font-black">{Math.round(generatedAppeal.advocacy_strategy.confidence_score * 100)}%</p>
                  </div>
                </div>

                <div className="bg-white p-12 rounded-[64px] shadow-2xl border border-slate-100 relative">
                  <div className="flex justify-between items-start mb-12">
                     <div className="flex items-center space-x-6">
                        {clinic?.logoData && (
                          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                            <img src={clinic.logoData} className="h-16 object-contain" alt="Practice Logo" />
                          </div>
                        )}
                        <div>
                          <h2 className="text-3xl font-black tracking-tighter text-slate-900">Claim Advocacy</h2>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Provider Ref: {clinic?.npi}</p>
                        </div>
                     </div>
                     <button onClick={executeDataShredder} className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-all border border-red-100">
                        <Scissors className="w-6 h-6" />
                     </button>
                  </div>

                  <div className="relative group">
                    <textarea 
                      className="w-full h-[700px] p-12 rounded-[48px] bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-blue-600 outline-none transition-all font-serif text-lg leading-[1.8] resize-none shadow-inner mb-8"
                      value={editedAppealText}
                      onChange={(e) => setEditedAppealText(e.target.value)}
                    />
                    
                    {/* Visual Signature Inlay */}
                    {clinic?.signatureData && (
                      <div className="absolute bottom-28 left-12 p-4 bg-white/50 backdrop-blur-sm rounded-2xl pointer-events-none opacity-80 border border-slate-200">
                         <img src={clinic.signatureData} className="h-16 object-contain grayscale mix-blend-multiply" alt="Signature Overlay" />
                         <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">Authenticated Digital Signature</p>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={handleSendFax} 
                    disabled={isFaxing} 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-10 rounded-[40px] font-black text-3xl shadow-3xl transition-all disabled:opacity-20 flex items-center justify-center group active:scale-95"
                  >
                    {isFaxing ? (
                      <div className="flex items-center space-x-4">
                        <Loader2 className="w-8 h-8 animate-spin" />
                        <span>Transmitting {faxProgress}%</span>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <Send className="w-8 h-8 mr-6 group-hover:translate-x-3 transition-transform" />
                        <span>Send Secure Fax</span>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[80px] h-full min-h-[900px] flex flex-col items-center justify-center p-24 text-center">
                <div className="bg-white p-16 rounded-full shadow-2xl mb-12">
                   <Target className="w-24 h-24 text-slate-100" />
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-6">Autonomous Triage Ready.</h3>
                <p className="max-w-md text-slate-400 text-xl font-medium leading-relaxed italic">
                  Upload a denial to let the AI agent determine the winning strategy and map the medical policy.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white rounded-[56px] shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-12 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-100">
                  <History className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-black tracking-tighter text-slate-900">Claim History</h2>
              </div>
              <div className="flex items-center space-x-12">
                 <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Recovered</p>
                    <p className="text-2xl font-black text-slate-900">{formatCurrency(history.reduce((acc, curr) => acc + (curr.recovered_amount || 0), 0))}</p>
                 </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/30">
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Date</th>
                    <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Claim</th>
                    <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Strategy Used</th>
                    <th className="px-6 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                    <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Yield</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentHistory.length > 0 ? (
                    currentHistory.map((record) => (
                      <tr key={record.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-10 py-8 text-sm font-bold text-slate-900">{new Date(record.created_at).toLocaleDateString()}</td>
                        <td className="px-6 py-8">
                           <p className="text-sm font-black text-slate-900 tracking-tight">{record.insurance_payer}</p>
                           <p className="text-xs font-medium text-slate-500">Ref: {record.claim_reference}</p>
                        </td>
                        <td className="px-6 py-8">
                          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{record.strategy_label}</span>
                        </td>
                        <td className="px-6 py-8">
                           <div className="flex items-center space-x-2">
                             <div className="w-2 h-2 rounded-full bg-green-500"></div>
                             <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Sent</span>
                           </div>
                        </td>
                        <td className="px-10 py-8 text-right font-black text-slate-900">{formatCurrency(record.recovered_amount)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-40 text-center opacity-20">
                         <History className="w-16 h-16 mx-auto mb-6" />
                         <p className="text-xl font-bold uppercase tracking-widest">No History</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="p-10 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="p-3 rounded-2xl border-2 border-slate-200 disabled:opacity-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="p-3 rounded-2xl border-2 border-slate-200 disabled:opacity-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;
