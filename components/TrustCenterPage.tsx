
import React from 'react';
import { Lock, ShieldCheck, Database, Trash2, CheckCircle, ShieldAlert } from 'lucide-react';

const TrustCenterPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="bg-white border-b border-slate-200 pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Trust & Compliance</h1>
          <p className="text-xl text-slate-600">How we handle healthcare data with Zero-Retention architecture.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-12 space-y-12">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-start space-x-6">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">The "Zero Retention" Promise</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Unlike traditional SaaS, AutoAppeal is built on a "Stateless Processing" model. When you upload a denial letter:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex items-center text-blue-600 font-bold mb-2">
                    <Database className="w-4 h-4 mr-2" /> In-Memory Only
                  </div>
                  <p className="text-sm text-slate-500">Text extraction and AI analysis happen in ephemeral server RAM. No PDF data touches our persistent disks.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <div className="flex items-center text-red-600 font-bold mb-2">
                    <Trash2 className="w-4 h-4 mr-2" /> Automatic Purge
                  </div>
                  <p className="text-sm text-slate-500">Once the fax is transmitted via Phaxio, the document context is destroyed. We only store the Phaxio ID and Claim Reference.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <ShieldCheck className="w-6 h-6 mr-2 text-green-600" /> HIPAA Ready
            </h3>
            <ul className="space-y-4">
              {[
                "Business Associate Agreement (BAA) signed with all clients.",
                "AES-256 encryption for data in transit (TLS 1.3).",
                "Internal access logs for administrative actions (Audit Trails).",
                "Regular vulnerability scanning and penetration testing."
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-600">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <ShieldAlert className="w-6 h-6 mr-2 text-orange-600" /> Human-in-the-Loop
            </h3>
            <p className="text-slate-600 mb-4">
              AI helps write the argument, but medical decisions remain human.
            </p>
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 text-sm text-orange-800">
              <strong>Security Protocol:</strong> Users MUST review and click "Confirm Appeal" before any fax is sent. This prevents hallucinated errors from reaching payers.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustCenterPage;
