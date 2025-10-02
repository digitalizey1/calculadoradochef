import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppState } from '../context/AppStateContext';
import { api } from '../services/api';

export default function OrcamentosPage() {
  const { token } = useAuth();
  const { loadSnapshot, eventData, team, foods, drinks, garnishes, confectionery, thematicTables, fixedCosts, profitMargin, contingency } = useAppState();
  const navigate = useNavigate();
  
  const [orcamentos, setOrcamentos] = useState<any[]>([]);
  const [nome, setNome] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Carregar orçamentos
  const carregarOrcamentos = async () => {
    if (!token) return;
    
    try {
      setLoading(true);
      const dados = await api.getOrcamentos(token);
      console.log('🔍 DEBUG - Orçamentos carregados na página:', dados);
      setOrcamentos(dados);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar orçamentos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarOrcamentos();
  }, [token]);

  // Salvar orçamento
  const salvarOrcamento = async () => {
    if (!token) {
      setError('Faça login para salvar');
      return;
    }

    const nomeTrimmed = nome.trim();
    // Nome não é mais obrigatório - será gerado automaticamente se vazio

    try {
      setLoading(true);
      setError(null);
      setMessage(null);

      // Pegar dados atuais do contexto
      const dadosAtuais = {
        eventData,
        team,
        foods,
        drinks,
        garnishes,
        confectionery,
        thematicTables,
        fixedCosts,
        profitMargin,
        contingency,
      };

      console.log('🔍 DEBUG - OrcamentosPage salvando:', { nomeTrimmed, dadosKeys: Object.keys(dadosAtuais) });

      await api.createOrcamento(token, nomeTrimmed, dadosAtuais);
      setMessage('Orçamento salvo com sucesso!');
      setNome('');
      await carregarOrcamentos();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar orçamento');
    } finally {
      setLoading(false);
    }
  };

  // Deletar orçamento
  const deletarOrcamento = async (id: string) => {
    if (!token) return;

    try {
      await api.deleteOrcamento(token, id);
      await carregarOrcamentos();
    } catch (err: any) {
      setError(err.message || 'Erro ao deletar orçamento');
    }
  };

  // Carregar orçamento
  const carregarOrcamento = async (id: string) => {
    const orcamento = orcamentos.find(o => o.id === id);
    if (!orcamento) return;

    try {
      const dados = typeof orcamento.dados === 'string' ? JSON.parse(orcamento.dados || '{}') : orcamento.dados;
      loadSnapshot(dados);
      setMessage('Orçamento carregado com sucesso!');
      navigate('/event');
    } catch (err: any) {
      setError('Erro ao carregar dados do orçamento');
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-emerald-900 mb-2">Orçamentos Salvos</h2>
        <p className="text-gray-600">Gerencie seus orçamentos salvos</p>
      </div>

      {/* Formulário de Salvar */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-xl border border-emerald-200">
        <h3 className="text-lg font-semibold text-emerald-800 mb-4">💾 Salvar Orçamento Atual</h3>
        <div className="flex items-end gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome do orçamento
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              value={nome}
              onChange={(e) => {
                console.log('🔍 DEBUG - OrcamentosPage input mudou:', e.target.value);
                setNome(e.target.value);
              }}
              disabled={!token || loading}
              placeholder="Digite o nome do orçamento (opcional)"
            />
          </div>
          <button
            className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            onClick={salvarOrcamento}
            disabled={!token || loading}
          >
            {loading ? 'Salvando...' : '💾 Salvar'}
          </button>
        </div>
        
        {!token && (
          <p className="text-sm text-amber-600 mt-3 flex items-center gap-2">
            ⚠️ Faça login para salvar orçamentos
          </p>
        )}
        
        {message && (
          <p className="text-sm text-emerald-700 mt-3 flex items-center gap-2">
            ✅ {message}
          </p>
        )}
        
        {error && (
          <p className="text-sm text-red-700 mt-3 flex items-center gap-2">
            ❌ {error}
          </p>
        )}
      </div>

      {/* Lista de Orçamentos */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          📋 Meus Orçamentos ({orcamentos.length})
        </h3>

        {orcamentos.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
            <div className="text-6xl mb-4">📝</div>
            <h4 className="text-lg font-medium text-gray-600 mb-2">Nenhum orçamento salvo</h4>
            <p className="text-gray-500">Crie seu primeiro orçamento usando o formulário acima</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orcamentos.map((orcamento) => (
              <div key={orcamento.id} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-gray-800 mb-1">
                      {orcamento.nome}
                    </h4>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <span>📅</span>
                      {new Date(orcamento.createdAt).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div className="text-2xl">📊</div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="flex-1 px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                    onClick={() => carregarOrcamento(orcamento.id)}
                  >
                    <span>▶️</span>
                    Abrir
                  </button>
                  <button
                    className="px-4 py-2 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                    onClick={() => deletarOrcamento(orcamento.id)}
                    title="Excluir orçamento"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
