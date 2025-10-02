# 🎨 Guia de Integração - Sistema de Tema

## Arquitetura Implementada

### **1. ThemeContext (`apps/web/src/context/ThemeContext.tsx`)**
- **Gerenciamento centralizado** do tema por usuário
- **localStorage por usuário** com chave `theme_user_{userId}`
- **Sincronização com backend** automática
- **Fallback para light** em caso de erro

### **2. AuthContext Atualizado (`apps/web/src/context/AuthContext.tsx`)**
- **Extração de userId** do token JWT
- **Integração com ThemeContext** para inicialização
- **Logs detalhados** para debug

### **3. Estrutura de Providers (`apps/web/src/main.tsx`)**
```tsx
<ThemeProvider>
  <AuthProvider>
    <AppStateProvider>
      <RouterProvider router={router} />
    </AppStateProvider>
  </AuthProvider>
</ThemeProvider>
```

## Funcionalidades Implementadas

### **✅ Requisitos Atendidos:**

1. **Tela de login sempre clara** ✅
   - `LoginPage` força tema light
   - Não carrega tema do usuário antes do login

2. **Novo usuário com tema light** ✅
   - `initThemeOnRegister()` define light como padrão
   - Salva no localStorage e backend

3. **Tema salvo aplicado após login** ✅
   - `loadUserTheme()` carrega do backend
   - Fallback para localStorage se backend falhar

4. **Mudança de tema salva** ✅
   - `setTheme()` atualiza localStorage e backend
   - Persistência automática

5. **localStorage por usuário** ✅
   - Chave: `theme_user_{userId}`
   - Isolamento entre usuários

6. **Arquitetura limpa** ✅
   - `ThemeContext` com métodos específicos
   - Separação de responsabilidades

7. **Tela de login isolada** ✅
   - Não carrega tema do usuário
   - Sempre light

8. **Fallback para light** ✅
   - Em caso de erro, usa light
   - Tratamento robusto de erros

## Como Usar

### **1. No Componente:**
```tsx
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { theme, setTheme, isLoading } = useTheme();
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  
  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
```

### **2. Para Inicializar Tema de Novo Usuário:**
```tsx
import { useTheme } from '../context/ThemeContext';

function RegisterPage() {
  const { initThemeOnRegister } = useTheme();
  
  const handleRegister = async (userData) => {
    const user = await register(userData);
    await initThemeOnRegister(user.id); // Inicializa com light
  };
}
```

### **3. Para Carregar Tema do Usuário:**
```tsx
import { useTheme } from '../context/ThemeContext';

function AppLayout() {
  const { loadUserTheme } = useTheme();
  const { userId } = useAuth();
  
  useEffect(() => {
    if (userId) {
      loadUserTheme(userId); // Carrega tema salvo
    }
  }, [userId]);
}
```

## Fluxo de Funcionamento

### **1. Tela de Login:**
```
1. App inicia → Tema light aplicado
2. Usuário faz login → AuthContext extrai userId
3. Navegação para app → ThemeContext carrega tema do usuário
```

### **2. Novo Usuário:**
```
1. Usuário se registra → AuthContext extrai userId
2. initThemeOnRegister() → Define light como padrão
3. Salva no localStorage e backend
4. Aplica tema light
```

### **3. Usuário Existente:**
```
1. Usuário faz login → AuthContext extrai userId
2. loadUserTheme() → Carrega do backend
3. Se falhar → Carrega do localStorage
4. Se falhar → Usa light como fallback
5. Aplica tema carregado
```

### **4. Mudança de Tema:**
```
1. Usuário clica toggle → setTheme() chamado
2. Aplica tema imediatamente
3. Salva no localStorage (chave por usuário)
4. Salva no backend
5. Persiste para próximos logins
```

## Testes

### **1. Script de Teste:**
```javascript
// Execute no console do navegador:
// Copie o conteúdo de test-theme-complete.js
```

### **2. Testes Manuais:**
1. **Acesse a aplicação** → Deve estar light
2. **Faça login** → Deve carregar tema do usuário
3. **Mude o tema** → Deve alternar e salvar
4. **Faça logout/login** → Deve manter tema salvo
5. **Registre novo usuário** → Deve iniciar com light

### **3. Verificações:**
- **Console logs** detalhados
- **localStorage** com chave por usuário
- **Backend** recebendo/salvando corretamente
- **Tela de login** sempre light

## Estrutura de Arquivos

```
apps/web/src/
├── context/
│   ├── ThemeContext.tsx      # Gerenciamento de tema
│   └── AuthContext.tsx       # Autenticação + userId
├── pages/
│   ├── LoginPage.tsx         # Sempre light
│   └── _layout/AppLayout.tsx # Carrega tema do usuário
├── styles/
│   └── index.css             # Estilos para .light e .dark
└── main.tsx                  # Providers + inicialização light
```

## Logs Esperados

### **Login:**
```
☀️ Main: Aplicando tema light globalmente
☀️ Login: Garantindo tema light
✅ AuthContext: Login realizado, userId: [ID]
👤 AppLayout: Carregando tema do usuário: [ID]
🎨 ThemeContext: Aplicando tema: [light/dark]
```

### **Registro:**
```
✅ AuthContext: Registro realizado, userId: [ID]
🆕 ThemeContext: Inicializando tema para novo usuário: [ID]
✅ Login: Tema light inicializado para novo usuário
```

### **Mudança de Tema:**
```
🔄 AppLayout: Alternando tema de light para dark
🎨 ThemeContext: Aplicando tema: dark
💾 ThemeContext: Tema salvo no localStorage: theme_user_[ID] dark
🌐 ThemeContext: Salvando tema no backend: dark
✅ ThemeContext: Tema salvo no backend com sucesso
```

## Troubleshooting

### **Problema: Tema não muda**
- Verificar se ThemeProvider está envolvendo a app
- Verificar logs no console
- Verificar se localStorage está sendo atualizado

### **Problema: Tema não persiste**
- Verificar se backend está rodando
- Verificar se userId está sendo extraído corretamente
- Verificar se API está funcionando

### **Problema: Login não está light**
- Verificar se LoginPage está forçando tema light
- Verificar se main.tsx está inicializando light

## Conclusão

O sistema está completamente implementado e atende a todos os requisitos:
- ✅ Login sempre light
- ✅ Novo usuário com light padrão
- ✅ Tema persistente por usuário
- ✅ localStorage por usuário
- ✅ Sincronização com backend
- ✅ Fallback robusto
- ✅ Arquitetura limpa
- ✅ Logs detalhados

