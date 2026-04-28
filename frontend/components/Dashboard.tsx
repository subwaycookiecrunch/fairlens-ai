'use client';
import { useState } from 'react';
import { UploadCloud, CheckCircle, AlertTriangle, Activity, BarChart2, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(1);
  const [metrics, setMetrics] = useState<any>(null);
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const mockData = [
    { name: 'Disparate Impact', Original: 0.72, Mitigated: 0.95 },
    { name: 'Demographic Parity', Original: 0.18, Mitigated: 0.05 },
    { name: 'Equalized Odds', Original: 0.12, Mitigated: 0.04 },
  ];

  const handleUpload = () => {
    setLoading(true);
    setTimeout(() => {
      setStep(2);
      setLoading(false);
    }, 1500);
  };

  const handleDetect = () => {
    setLoading(true);
    setTimeout(() => {
      setMetrics({ status: 'Biased' });
      setExplanation("The model exhibits bias because the Disparate Impact Ratio is below 0.8. This means the minority group is being selected at a significantly lower rate than the majority group. We recommend applying 'Reweighing' to the dataset before training to assign different weights to instances based on their class and protected attribute to ensure fairness.");
      setStep(3);
      setLoading(false);
    }, 2000);
  };

  const handleMitigate = () => {
    setLoading(true);
    setTimeout(() => {
      setMetrics({ status: 'Fair (Mitigated)' });
      setStep(4);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-5xl space-y-8 animate-in fade-in zoom-in duration-500">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          <span className="gradient-text">FairLens AI</span>
        </h1>
        <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
          Upload your dataset or model. Detect hidden bias. Understand the impact. Mitigate automatically.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-between items-center bg-slate-800/50 p-4 rounded-2xl backdrop-blur-md border border-slate-700/50">
        {[
          { num: 1, label: 'Upload' },
          { num: 2, label: 'Detect' },
          { num: 3, label: 'Explain' },
          { num: 4, label: 'Mitigate' }
        ].map((s) => (
          <div key={s.num} className={`flex items-center space-x-2 ${step >= s.num ? 'text-primary' : 'text-slate-500'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= s.num ? 'bg-primary/20 border border-primary' : 'bg-slate-800'}`}>
              {step > s.num ? <CheckCircle size={16} /> : s.num}
            </div>
            <span className="hidden md:inline font-medium">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Step 1: Upload */}
      {step === 1 && (
        <div className="glass-panel p-12 rounded-3xl text-center space-y-6 transition-all hover:border-primary/50">
          <UploadCloud size={64} className="mx-auto text-slate-400 mb-4" />
          <h2 className="text-2xl font-semibold">Upload Dataset</h2>
          <p className="text-slate-400">Supported formats: CSV, JSON</p>
          <input 
            type="file" 
            className="hidden" 
            id="file-upload" 
            onChange={(e) => setFile(e.target.files?.[0] || null)} 
          />
          <label htmlFor="file-upload" className="cursor-pointer inline-block px-8 py-3 bg-slate-800 hover:bg-slate-700 rounded-full font-medium transition-colors border border-slate-600">
            {file ? file.name : "Choose File"}
          </label>
          <div className="pt-4">
            <button 
              onClick={handleUpload}
              disabled={!file || loading}
              className="px-8 py-3 bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
            >
              {loading ? 'Uploading...' : 'Continue'}
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Detect & Explain */}
      {step === 2 && (
        <div className="glass-panel p-8 rounded-3xl space-y-8">
          <div className="flex justify-between items-center border-b border-slate-700 pb-4">
            <h2 className="text-2xl font-semibold flex items-center"><Activity className="mr-3" /> Target & Attributes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Target Variable</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none">
                <option>Approved_For_Loan</option>
                <option>Income_>_50K</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Protected Attribute</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-primary outline-none">
                <option>Gender</option>
                <option>Race</option>
                <option>Age</option>
              </select>
            </div>
          </div>
          <div className="pt-4 text-center">
            <button 
              onClick={handleDetect}
              disabled={loading}
              className="px-8 py-3 bg-accent hover:bg-purple-600 disabled:opacity-50 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center justify-center mx-auto"
            >
              <Zap className="mr-2" size={18} /> {loading ? 'Running Bias Engine...' : 'Scan for Bias'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Explanation & Metrics */}
      {step === 3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-8 rounded-3xl border-l-4 border-l-red-500">
            <h2 className="text-2xl font-semibold flex items-center text-red-400 mb-6">
              <AlertTriangle className="mr-3" /> High Bias Detected
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="text-sm text-slate-400">Disparate Impact Ratio</div>
                <div className="text-3xl font-bold text-red-400">0.72 <span className="text-sm font-normal text-slate-500">(&lt; 0.80 threshold)</span></div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <div className="text-sm text-slate-400">Demographic Parity Diff.</div>
                <div className="text-3xl font-bold text-orange-400">0.18</div>
              </div>
            </div>
          </div>
          
          <div className="glass-panel p-8 rounded-3xl flex flex-col">
            <h2 className="text-xl font-semibold mb-4 text-primary flex items-center">
              <Zap className="mr-2" size={20}/> Gemini Explanation
            </h2>
            <div className="bg-slate-800/50 rounded-xl p-5 text-slate-300 leading-relaxed flex-grow border border-slate-700">
              {explanation}
            </div>
            <button 
              onClick={handleMitigate}
              disabled={loading}
              className="mt-6 w-full py-3 bg-secondary hover:bg-emerald-500 disabled:opacity-50 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              {loading ? 'Applying Fixes...' : 'Auto-Mitigate Bias'}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Mitigated Dashboard */}
      {step === 4 && (
        <div className="glass-panel p-8 rounded-3xl space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold flex items-center text-emerald-400">
              <CheckCircle className="mr-3" size={32} /> Model is now Fair
            </h2>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium border border-slate-600 transition-colors">
              Download Audit Report PDF
            </button>
          </div>
          
          <div className="h-80 w-full pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="Original" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Mitigated" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
