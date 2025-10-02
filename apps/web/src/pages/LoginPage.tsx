import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { login, register } = useAuth();
  const { initThemeOnRegister } = useTheme();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // CRÍTICO: Tela de login SEMPRE usa tema light
  // NÃO chama loadUserTheme nem aplica tema do usuário
  useEffect(() => {
    console.log('☀️ Login: Aplicando tema light (não carrega tema do usuário)');
    
    // Função para aplicar tema light
    const applyLightTheme = () => {
      try {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        document.documentElement.style.backgroundColor = '#ffffff';
        document.documentElement.style.color = '#000000';
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#000000';
      } catch (error) {
        console.error('❌ Login: Erro ao aplicar tema light:', error);
      }
    };
    
    // Aplicar imediatamente
    applyLightTheme();
    
    // Aplicar novamente após um pequeno delay para garantir
    setTimeout(applyLightTheme, 100);
  }, []);

  const submit = async () => {
    try {
      setError(null);
      setLoading(true);
      
      if (mode === 'login') {
        await login(email, password);
        console.log('✅ Login: Login realizado com sucesso');
      } else {
        await register(name, email, password);
        console.log('✅ Login: Registro realizado com sucesso');
        
        // Inicializar tema light para novo usuário
        const token = localStorage.getItem('auth_token');
        if (token) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const userId = payload.sub;
            if (userId) {
              await initThemeOnRegister(userId);
              console.log('✅ Login: Tema light inicializado para novo usuário');
            }
          } catch (error) {
            console.error('❌ Login: Erro ao inicializar tema:', error);
          }
        }
      }
      
      navigate('/');
    } catch (e: any) {
      setError(e?.message || 'Erro ao autenticar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-xl border border-gray-700 p-6 space-y-4">
        <h1 className="text-2xl font-bold text-emerald-400 text-center">Calculadora Do Chef</h1>
        <p className="text-center text-sm text-gray-300">Acesse sua conta para continuar</p>

        {mode === 'register' && (
          <div>
            <label className="block text-sm mb-1 text-gray-300">Nome</label>
            <input className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white" value={name} onChange={e=>setName(e.target.value)} />
          </div>
        )}
        <div>
          <label className="block text-sm mb-1 text-gray-300">Email</label>
          <input className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm mb-1 text-gray-300">Senha</label>
          <input type="password" className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>

        {error && <div className="text-sm text-red-400">{error}</div>}

        <button className="w-full py-2 rounded bg-emerald-600 text-white disabled:opacity-50 hover:bg-emerald-700" onClick={submit} disabled={loading}>
          {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Registrar'}
        </button>

        <button className="w-full py-2 rounded border border-gray-600 text-gray-300 hover:bg-gray-700" onClick={()=> setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Criar uma conta' : 'Já tenho conta'}
        </button>
      </div>
    </div>
  );
}


