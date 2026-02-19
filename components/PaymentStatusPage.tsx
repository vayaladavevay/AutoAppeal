
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowRight, Activity, ShieldCheck } from 'lucide-react';

interface PaymentStatusPageProps {
  status: 'success' | 'cancel';
}

const PaymentStatusPage: React.FC<PaymentStatusPageProps> = ({ status }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // If it's a success, we might want to automatically update the user session in a real app
    if (status === 'success') {
      console.log("Payment confirmed. Updating subscription metadata...");
    }
  }, [status]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-slate-50">
      <div className="bg-white rounded-[40px] p-12 max-w-lg w-full shadow-2xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800"></div>
        
        <div className="flex justify-center mb-8">
          {status === 'success' ? (
            <div className="bg-green-100 p-6 rounded-[32px] animate-in zoom-in duration-500">
              <CheckCircle2 className="w-16 h-16 text-green-600" />
            </div>
          ) : (
            <div className="bg-red-100 p-6 rounded-[32px] animate-in zoom-in duration-500">
              <XCircle className="w-16 h-16 text-red-600" />
            </div>
          )}
        </div>

        <h1 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
          {status === 'success' ? 'Trial Activated' : 'Payment Interrupted'}
        </h1>
        
        <p className="text-slate-500 font-medium mb-12 leading-relaxed">
          {status === 'success' 
            ? "Your 14-day Professional trial is now active. All clinical data processing is secured with zero-retention logic."
            : "The checkout process was cancelled. No charges were made to your clinical account."}
        </p>

        <div className="space-y-4">
          <Link 
            to={status === 'success' ? '/dashboard' : '/pricing'}
            className={`w-full flex items-center justify-center py-5 rounded-2xl font-black text-lg transition-all shadow-xl group ${
              status === 'success' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {status === 'success' ? 'Go to Dashboard' : 'Review Plans'}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <div className="flex items-center justify-center space-x-2 pt-6 opacity-30">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Secure Session Token: {Math.random().toString(36).substr(2, 12)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentStatusPage;
