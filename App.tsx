
import React, { useState, useRef } from 'react';
import { Search, Camera, Upload, Utensils, Sparkles, Loader2, RefreshCcw } from 'lucide-react';
import { analyzeFood } from './services/geminiService';
import { FoodAnalysis } from './types';
import FoodDetails from './components/FoodDetails';
import ChatPanel from './components/ChatPanel';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = async (text?: string, imageBase64?: string) => {
    if (!text && !imageBase64) return;
    
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeFood(text || "", imageBase64);
      setAnalysis(result);
      setQuery('');
    } catch (err: any) {
      console.error(err);
      setError("We couldn't analyze that food item. Please try again with a clearer name or image.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      handleAnalyze(undefined, base64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-slate-900 pb-20">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 glass-effect border-b border-slate-200 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-200">
              <Utensils className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
              GastronomyAI
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Dictionary</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">Recipes</span>
            <span className="hover:text-indigo-600 cursor-pointer transition-colors">About</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 pt-12 md:pt-20">
        {!analysis && !isAnalyzing ? (
          <div className="flex flex-col items-center text-center space-y-12 animate-in fade-in zoom-in duration-1000">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest border border-indigo-100 mb-2">
                <Sparkles size={14} /> AI-Powered Food Intelligence
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Know every <span className="text-indigo-600 italic">bite</span> you take.
              </h2>
              <p className="text-xl text-slate-500">
                Identify any dish or ingredient instantly. Get deep nutritional insights, historical origins, and health benefits powered by Gemini.
              </p>
            </div>

            <div className="w-full max-w-3xl space-y-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-indigo-400 blur-2xl opacity-10 group-focus-within:opacity-20 transition-opacity"></div>
                <div className="relative flex flex-col md:flex-row gap-2 bg-white p-2 rounded-[2rem] shadow-2xl border border-slate-100">
                  <div className="flex-1 flex items-center px-4">
                    <Search className="text-slate-400 mr-3" size={20} />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAnalyze(query)}
                      placeholder="Enter a food name (e.g., 'Blueberries', 'Pad Thai')..."
                      className="w-full bg-transparent border-none outline-none py-4 text-lg text-slate-700 placeholder:text-slate-300 font-medium"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 px-6 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl transition-all font-semibold"
                    >
                      <Camera size={20} />
                      <span className="hidden sm:inline">Scan</span>
                    </button>
                    <button 
                      onClick={() => handleAnalyze(query)}
                      className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl transition-all font-semibold shadow-lg shadow-indigo-100"
                    >
                      Analyze
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-400 font-medium italic">
                Try searching: "Avocado Toast", "Durian Fruit", or upload a photo of your lunch.
              </p>
            </div>
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
              {[
                { title: "20k+ Foods", desc: "Global database" },
                { title: "Deep Nutrition", desc: "Full macro profiles" },
                { title: "Visual Recognition", desc: "Instant ID from photos" },
                { title: "Cultural Context", desc: "History & Origins" }
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm text-center">
                  <div className="text-indigo-600 font-bold text-xl">{stat.title}</div>
                  <div className="text-slate-500 text-sm mt-1">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : isAnalyzing ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-pulse">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 animate-pulse"></div>
              <Loader2 className="animate-spin text-indigo-600 relative" size={64} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800">Consulting GastronomyAI...</h3>
              <p className="text-slate-500 max-w-sm">
                Identifying flavors, gathering nutritional data, and researching history just for you.
              </p>
            </div>
          </div>
        ) : analysis ? (
          <div className="space-y-12 pb-20">
            <button 
              onClick={() => { setAnalysis(null); setQuery(''); }}
              className="group flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors font-medium"
            >
              <RefreshCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
              Analyze another food
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <FoodDetails food={analysis} />
              </div>
              <div className="lg:col-span-1 sticky top-24 h-fit">
                <ChatPanel foodName={analysis.name} />
              </div>
            </div>
          </div>
        ) : null}

        {error && (
          <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 text-center animate-in slide-in-from-top-4">
            {error}
          </div>
        )}
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 border-t border-slate-100 pt-12 text-center text-slate-400 text-sm">
        <p>&copy; 2024 GastronomyAI. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
