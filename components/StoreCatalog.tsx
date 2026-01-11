
import React, { useState } from 'react';
import { Plus, Search, Trash2, FileJson, Database, Edit2, Check, X } from 'lucide-react';
import { StoreMaster } from '../types';

interface StoreCatalogProps {
  stores: StoreMaster[];
  onUpdateStores: (stores: StoreMaster[]) => void;
}

const StoreCatalog: React.FC<StoreCatalogProps> = ({ stores, onUpdateStores }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [rawJson, setRawJson] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  const filteredStores = stores.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(rawJson);
      if (Array.isArray(parsed)) {
        const newStores = parsed.map(s => ({
          id: s.id || crypto.randomUUID(),
          name: s.name || 'PDV Sin Nombre',
          address: s.address || 'Sin Dirección',
          channel: s.channel || 'Tradicional',
          city: s.city || 'N/A'
        }));
        onUpdateStores([...stores, ...newStores]);
        setRawJson('');
        setIsImporting(false);
      }
    } catch (e) {
      alert('Error: JSON inválido.');
    }
  };

  const removeStore = (id: string) => {
    if (confirm('¿Eliminar esta tienda del catálogo maestro?')) {
      onUpdateStores(stores.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Base de Datos de PDVs</h1>
          <p className="text-slate-500">Gestión centralizada de puntos de venta disponibles.</p>
        </div>
        <button 
          onClick={() => setIsImporting(!isImporting)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-200"
        >
          <FileJson size={18} />
          {isImporting ? 'Cancelar' : 'Importar Masivo'}
        </button>
      </header>

      {isImporting && (
        <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-blue-200 animate-in zoom-in-95">
          <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Pegar JSON de Tiendas</label>
          <textarea
            className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50/50 font-mono text-xs"
            placeholder='[{"name": "Oxxo 1", "address": "Av. Principal 123"}, {"name": "Bodega 2", "address": "Calle 4"}]'
            value={rawJson}
            onChange={e => setRawJson(e.target.value)}
          />
          <button
            onClick={handleImportJson}
            className="mt-3 w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Check size={18} /> Procesar e Importar al Catálogo
          </button>
        </div>
      )}

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 font-medium"
            placeholder="Buscar tienda por nombre o dirección..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="pb-4 px-4">Punto de Venta</th>
                <th className="pb-4 px-4">Dirección</th>
                <th className="pb-4 px-4">Canal</th>
                <th className="pb-4 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStores.map(store => (
                <tr key={store.id} className="group hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-4 font-bold text-slate-900">{store.name}</td>
                  <td className="py-4 px-4 text-sm text-slate-500">{store.address}</td>
                  <td className="py-4 px-4 text-xs">
                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-bold uppercase">{store.channel || 'General'}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button 
                      onClick={() => removeStore(store.id)}
                      className="p-2 text-slate-300 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStores.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-20 text-center text-slate-400 italic">No hay tiendas en el catálogo.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StoreCatalog;
