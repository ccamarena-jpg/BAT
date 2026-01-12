
import React from 'react';
import { MapPin, Navigation, Store, Info, ArrowRight } from 'lucide-react';
import { POSAudit, AssignedStore } from '../types';

interface StoreMapViewProps {
  stores: (AssignedStore | POSAudit)[];
  title: string;
}

const StoreMapView: React.FC<StoreMapViewProps> = ({ stores, title }) => {
  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <MapPin size={16} className="text-blue-600" />
            {title}
          </h3>
        </div>

        {/* Visualización de Mapa Simplificada / Iframe de Maps si se requiere realismo */}
        <div className="aspect-[16/9] w-full bg-slate-100 rounded-3xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')] bg-cover opacity-20 grayscale"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
             {stores.filter(s => s.location).map((s, idx) => (
               <div 
                 key={idx} 
                 className="absolute transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform cursor-pointer"
                 style={{ 
                   left: `${40 + (idx * 5)}%`, 
                   top: `${30 + (idx * 10)}%` 
                 }}
               >
                 <div className="bg-blue-600 text-white p-2 rounded-full shadow-xl border-2 border-white animate-bounce">
                    <Store size={14} />
                 </div>
                 <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-2 py-1 rounded-lg shadow-lg border border-slate-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {/* Fixed property access for union type */}
                    <span className="text-[9px] font-black uppercase">{'storeName' in s ? s.storeName : s.name}</span>
                 </div>
               </div>
             ))}
             {stores.filter(s => s.location).length === 0 && (
               <div className="text-center text-slate-400">
                  <Info size={32} className="mx-auto mb-2 opacity-30" />
                  <p className="text-[10px] font-black uppercase">Sin coordenadas de GPS registradas</p>
               </div>
             )}
          </div>
        </div>

        <div className="mt-6 space-y-2">
           {stores.filter(s => s.location).map((s, idx) => (
             <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
               <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                   <Navigation size={14} />
                 </div>
                 <div>
                   {/* Fixed property access for union type */}
                   <div className="text-[10px] font-black text-slate-900 uppercase">{'storeName' in s ? s.storeName : s.name}</div>
                   <div className="text-[9px] font-bold text-slate-400 uppercase">
                     Lat: {s.location?.lat.toFixed(4)} • Lng: {s.location?.lng.toFixed(4)}
                   </div>
                 </div>
               </div>
               <a 
                 href={`https://www.google.com/maps/search/?api=1&query=${s.location?.lat},${s.location?.lng}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="p-2 bg-white text-slate-400 rounded-lg hover:text-blue-600 transition-colors"
               >
                 <ArrowRight size={16} />
               </a>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default StoreMapView;
