
import React, { useState } from 'react';
// Added missing icons CheckCircle2 and AlertCircle to the lucide-react imports
import { ChevronRight, Calendar, User, MapPin, Search, FileText, X, Image as ImageIcon, Store, Ban, Sparkles, Loader2, Package, Tag, AlertTriangle, Check, X as XIcon, CheckCircle2, AlertCircle } from 'lucide-react';
import { POSAudit, StoreStatus } from '../types';
import { generateAuditSummary } from '../services/geminiService';

interface HistoryViewProps {
  audits: POSAudit[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ audits }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAudit, setSelectedAudit] = useState<POSAudit | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const filteredAudits = audits
    .filter(a => 
      a.storeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      a.auditorName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.timestamp - a.timestamp);

  const handleOpenDetail = async (audit: POSAudit) => {
    setSelectedAudit(audit);
    setAiSummary(null);
    setIsGeneratingSummary(true);
    const summary = await generateAuditSummary(audit);
    setAiSummary(summary);
    setIsGeneratingSummary(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Historial de Auditorías</h1>
          <p className="text-slate-500">Consulta de registros y materiales verificados.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Tienda o auditor..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      <div className="grid gap-4">
        {filteredAudits.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
            <p className="text-slate-400">Sin registros que coincidan.</p>
          </div>
        ) : (
          filteredAudits.map(audit => (
            <div
              key={audit.id}
              onClick={() => handleOpenDetail(audit)}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 cursor-pointer transition-all flex items-center justify-between group"
            >
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-50 relative">
                  {audit.storeName.charAt(0)}
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${audit.storeStatus === StoreStatus.OPEN ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{audit.storeName}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(audit.timestamp).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {audit.auditorName}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
            </div>
          ))
        )}
      </div>

      {selectedAudit && (
        <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${selectedAudit.storeStatus === StoreStatus.OPEN ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  <Store size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedAudit.storeName}</h2>
                  <p className="text-sm text-slate-500">{new Date(selectedAudit.timestamp).toLocaleString()}</p>
                </div>
              </div>
              <button onClick={() => setSelectedAudit(null)} className="p-2 hover:bg-white rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* AI Insight Section */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="flex items-center gap-2 font-bold mb-3 text-blue-400">
                    <Sparkles size={18} />
                    Resumen Gemini
                  </h3>
                  {isGeneratingSummary ? (
                    <div className="flex items-center gap-3 text-slate-400 py-2">
                      <Loader2 className="animate-spin" size={18} />
                      <span className="text-sm">Generando...</span>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-200 whitespace-pre-wrap">{aiSummary}</p>
                  )}
                </div>
              </div>

              {/* Checklist Materials Review */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  {/* Fixed missing icon reference by adding to imports */}
                  <CheckCircle2 size={20} className="text-blue-500" />
                  Auditoría de Materiales (Checklist)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedAudit.checklist?.map((item) => (
                    <div key={item.itemName} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex justify-between items-start mb-3">
                        <span className="font-bold text-slate-800 text-sm">{item.itemName}</span>
                        {item.hasMaterial ? (
                          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-full">TIENE</span>
                        ) : (
                          <span className="bg-rose-100 text-rose-700 text-[10px] font-black px-2 py-0.5 rounded-full">NO TIENE</span>
                        )}
                      </div>
                      
                      {item.hasMaterial && item.photoBase64 ? (
                        <div className="aspect-video rounded-xl overflow-hidden border border-slate-200">
                          <img src={item.photoBase64} alt={item.itemName} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-rose-600 bg-rose-50 p-3 rounded-xl">
                          {/* Fixed missing icon reference by adding to imports */}
                          <AlertCircle size={14} className="shrink-0" />
                          <p className="text-xs font-medium italic">{item.reason || 'Sin razón especificada'}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* OOS Section */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Ban size={20} className="text-rose-500" />
                  Quiebres de Stock ({selectedAudit.oosItems?.length || 0})
                </h3>
                <div className="grid gap-2">
                  {selectedAudit.oosItems?.map((oos) => (
                    <div key={oos.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center">
                      <span className="font-bold text-sm">{oos.skuName}</span>
                      {!oos.meetsMinStock && <span className="text-xs text-rose-600 font-bold uppercase">{oos.reason}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t bg-white flex justify-end">
              <button onClick={() => setSelectedAudit(null)} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-lg">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryView;
