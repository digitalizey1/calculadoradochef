import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppState } from '../context/AppStateContext';
import { api } from '../services/api';

export default function HomePage() {
  const { token } = useAuth();
  const { loadSnapshot, startNewBudget } = useAppState();
  const navigate = useNavigate();
  const [presets, setPresets] = useState<any[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const load = async () => {
    if (!token) return;
    try {
      const res = await api.getOrcamentos(token);
      console.log('🔍 DEBUG - Orçamentos carregados:', res);
      setPresets(res);
    } catch (e: any) {
      setErr(e?.message || 'Falha ao listar orçamentos');
    }
  };

  useEffect(() => { load(); }, [token]);
  
  // Recarregar quando voltar para a página
  useEffect(() => {
    const handleFocus = () => load();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [token]);

  const startNew = () => {
    startNewBudget();
    navigate('/event');
  };
  const openPreset = async (p: any) => {
    try {
      const dados = typeof p.dados === 'string' ? JSON.parse(p.dados || '{}') : p.dados;
      loadSnapshot(dados);
      navigate('/event');
    } catch (err: any) {
      console.error('Erro ao carregar orçamento:', err);
      setErr('Erro ao carregar orçamento');
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-emerald-900 mb-2">🏠 Início</h2>
        <p className="text-gray-600">Gerencie seus orçamentos de eventos</p>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-xl border border-emerald-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-emerald-800 flex items-center gap-2">
            📊 Orçamentos Recentes
          </h3>
          <button 
            className="px-4 py-2 rounded-lg border border-emerald-600 text-emerald-800 hover:bg-emerald-50 font-medium transition-colors" 
            onClick={()=>navigate('/orcamentos')}
          >
            Ver todos
          </button>
        </div>
        {err && <p className="text-sm text-red-700 flex items-center gap-2 mb-4">❌ {err}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {presets.slice(0,6).map(p => (
            <div key={p.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">📋</div>
                  <div>
                    <div className="font-medium text-gray-800">{p.nome}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <span>📅</span>
                      {new Date(p.createdAt).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit', 
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
                <button 
                  className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center gap-1" 
                  onClick={()=>openPreset(p)}
                >
                  <span>▶️</span>
                  Abrir
                </button>
              </div>
            </div>
          ))}
          {!presets.length && (
            <div className="col-span-full text-center py-8 text-gray-500 flex items-center justify-center gap-2">
              <span>📝</span>
              Nenhum orçamento salvo ainda.
            </div>
          )}
        </div>
      </div>

      <div className="text-center mb-6">
        <button 
          className="px-8 py-4 rounded-xl bg-emerald-600 text-white text-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-2 mx-auto"
          onClick={startNew}
        >
          <span>➕</span>
          Criar Novo Orçamento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">📤</div>
          <div className="font-semibold text-lg mb-2">Importar/Exportar</div>
          <p className="text-sm text-gray-500">Em breve: exporte um orçamento para JSON e importe novamente.</p>
        </div>
        <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">📋</div>
          <div className="font-semibold text-lg mb-2">Modelos (templates)</div>
          <p className="text-sm text-gray-500">Em breve: comece rápido com modelos pré-configurados.</p>
        </div>
        <div className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow">
          <div className="text-3xl mb-3">🔗</div>
          <div className="font-semibold text-lg mb-2">Compartilhar</div>
          <p className="text-sm text-gray-500">Em breve: gere um link de leitura para enviar ao cliente.</p>
        </div>
      </div>
    </div>
  );
}


