import { Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { api } from '../../services/api';

function HeaderAuth() {
  const { token, logout } = useAuth();
  if (!token) return null;
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm opacity-80">Autenticado</span>
      <button className="px-3 py-2 rounded bg-white/20" onClick={logout}>Sair</button>
    </div>
  );
}

function Guard({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  const location = useLocation();
  if (!token) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <>{children}</>;
}

export default function AppLayout() {
  const navigate = useNavigate();
  const { token, userId } = useAuth();
  const { theme, setTheme, loadUserTheme, isLoading } = useTheme();
  const {
    eventData, team, foods, drinks, garnishes, confectionery, thematicTables,
    fixedCosts, profitMargin, contingency,
  } = useAppState();

  // CRÍTICO: Carregar tema do usuário APENAS após login
  // NÃO carrega na tela de login
  useEffect(() => {
    if (userId && token) {
      console.log('👤 AppLayout: Carregando tema do usuário após login:', userId);
      loadUserTheme(userId);
    } else {
      console.log('👤 AppLayout: Sem userId ou token, não carregando tema');
    }
  }, [userId, token, loadUserTheme]);

  // Função para alternar tema
  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    console.log('🔄 AppLayout: Alternando tema de', theme, 'para', newTheme);
    await setTheme(newTheme);
  };

  const steps = useMemo(() => [
    { key: 'event', label: 'Dados do Evento', path: '/event' },
    { key: 'team', label: 'Equipe', path: '/team' },
    { key: 'foods', label: 'Alimentos', path: '/foods' },
    { key: 'drinks', label: 'Bebidas', path: '/drinks' },
    { key: 'garnishes', label: 'Guarnições', path: '/garnishes' },
    { key: 'tables', label: 'Mesas Temáticas', path: '/tables' },
    { key: 'operational', label: 'Itens Operacionais', path: '/operational' },
    { key: 'results', label: 'Resultados', path: '/results' },
  ], []);
  const location = useLocation();
  const stepIndex = steps.findIndex(s => s.path === location.pathname);
  const isInSteps = stepIndex >= 0;
  const canPrev = stepIndex > 0;
  const canNext = stepIndex >= 0 && stepIndex < steps.length - 1;
  const isLast = stepIndex === steps.length - 1;
  const goPrev = () => { if (canPrev) navigate(steps[stepIndex - 1].path); };
  const goNext = () => { if (!isInSteps) navigate(steps[0].path); else if (canNext) navigate(steps[stepIndex + 1].path); };

  const [presetName, setPresetName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [saveErr, setSaveErr] = useState<string | null>(null);

  const snapshot = useMemo(() => ({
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
  }), [eventData, team, foods, drinks, garnishes, confectionery, thematicTables, fixedCosts, profitMargin, contingency]);


  const savePreset = async () => {
    if (!token) {
      setSaveErr('Faça login para salvar');
      return;
    }
    
    const name = presetName.trim();
    
    // ✅ VALIDAÇÃO: Nome é obrigatório
    if (!name || name === '') {
      setSaveErr('Por favor, digite um nome para o orçamento');
      return;
    }
    
    setSaving(true); 
    setSaveErr(null); 
    setSaveMsg(null);
    
    try {
      const resultado = await api.createOrcamento(token, name, snapshot);
      setSaveMsg('Orçamento salvo com sucesso!');
      setPresetName('');
    } catch (e: any) {
      console.error('Erro ao salvar:', e);
      setSaveErr(e?.message || 'Falha ao salvar orçamento');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Guard>
    <div className="container mx-auto p-4 max-w-7xl pb-16">
      <header className="bg-emerald-900 text-white p-6 rounded-xl mb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')} 
              className="px-4 py-2 rounded bg-white/20 hover:bg-white/30 transition-colors"
            >
              🏠 Início
            </button>
            <div>
              <h1 className="text-2xl font-bold">Calculadora Do Chef</h1>
              <p className="text-emerald-200">Calculadora Completa para Eventos</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HeaderAuth />
            <button 
              onClick={toggleTheme} 
              className="px-3 py-2 rounded bg-white/20 hover:bg-white/30 transition-colors flex items-center gap-2"
              title={theme === 'light' ? 'Alternar para modo escuro' : 'Alternar para modo claro'}
              disabled={isLoading}
            >
              {theme === 'light' ? '🌙' : '☀️'}
              <span className="hidden sm:inline">{theme === 'light' ? 'Escuro' : 'Claro'}</span>
              {isLoading && <span className="text-xs">...</span>}
            </button>
          </div>
        </div>
      </header>

      {isInSteps && (
        <div className="flex items-center justify-between gap-4 border-b mb-4 pb-3">
          <div className="text-sm text-gray-600">
            Etapa {stepIndex + 1} de {steps.length}: <span className="font-medium">{steps[stepIndex].label}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded border disabled:opacity-50" onClick={goPrev} disabled={!canPrev}>Voltar</button>
            <button className="px-3 py-2 rounded border disabled:opacity-50" onClick={goNext} disabled={!canNext}>Avançar</button>
          </div>
        </div>
      )}

      <div className="rounded-xl border p-4">
        <Outlet />
      </div>

      {isInSteps && isLast && (
        <div className="mt-4 p-4 rounded-xl border flex flex-col md:flex-row md:items-end gap-3">
          <div className="flex-1">
            <label className="block text-sm mb-1 font-medium">
              Nome do orçamento <span className="text-red-600">*</span>
            </label>
            <input 
              className="w-full p-2 border rounded focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" 
              value={presetName} 
              onChange={e => {
                setPresetName(e.target.value);
                // Limpar erro quando usuário começar a digitar
                if (saveErr) setSaveErr(null);
              }} 
              placeholder="Ex: Casamento João e Maria, Aniversário 15 anos, etc." 
              required
            />
            {saveMsg && <p className="text-sm text-emerald-700 mt-1 flex items-center gap-1">✅ {saveMsg}</p>}
            {saveErr && <p className="text-sm text-red-700 mt-1 flex items-center gap-1">❌ {saveErr}</p>}
          </div>
          <button 
            className="px-4 py-2 rounded bg-emerald-600 text-white disabled:opacity-50 hover:bg-emerald-700 transition-colors font-medium" 
            onClick={savePreset} 
            disabled={saving}
          >
            {saving ? 'Salvando...' : 'Salvar orçamento'}
          </button>
        </div>
      )}
    </div>
    </Guard>
  );
}


