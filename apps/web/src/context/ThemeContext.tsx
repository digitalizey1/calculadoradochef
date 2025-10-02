import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';
import { Theme, saveUserTheme, loadUserTheme as loadUserThemeFromStorage } from '../storage/themeStorage';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  loadUserTheme: (userId: string) => void;
  initThemeOnRegister: (userId: string) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Aplica tema no DOM
   */
  const applyTheme = useCallback((newTheme: Theme) => {
    console.log('🎨 ThemeContext: Aplicando tema:', newTheme);
    
    try {
      // Remover classes existentes
      document.documentElement.classList.remove('dark', 'light');
      
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.style.backgroundColor = '#1a1a1a';
        document.documentElement.style.color = '#e5e5e5';
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#e5e5e5';
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.style.backgroundColor = '#ffffff';
        document.documentElement.style.color = '#000000';
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#000000';
      }
    } catch (error) {
      console.error('❌ ThemeContext: Erro ao aplicar tema:', error);
    }
  }, []);

  /**
   * Salva tema no backend
   */
  const saveThemeToBackend = useCallback(async (theme: Theme) => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        console.log('⚠️ ThemeContext: Sem token, não salvando no backend');
        return;
      }

      console.log('🌐 ThemeContext: Salvando tema no backend:', theme);
      await api.updateUserConfig(token, { darkMode: theme === 'dark' });
      console.log('✅ ThemeContext: Tema salvo no backend com sucesso');
    } catch (error) {
      console.error('❌ ThemeContext: Erro ao salvar no backend:', error);
    }
  }, []);

  /**
   * Carrega tema do backend
   */
  const loadThemeFromBackend = useCallback(async (): Promise<Theme> => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        console.log('⚠️ ThemeContext: Sem token, não carregando do backend');
        return 'light';
      }

      console.log('🌐 ThemeContext: Carregando tema do backend');
      const config = await api.getUserConfig(token);
      const backendTheme: Theme = config.darkMode ? 'dark' : 'light';
      console.log('📖 ThemeContext: Tema carregado do backend:', backendTheme);
      return backendTheme;
    } catch (error) {
      console.error('❌ ThemeContext: Erro ao carregar do backend:', error);
      return 'light'; // Fallback para light
    }
  }, []);

  /**
   * Inicializa tema para novo usuário (sempre light)
   */
  const initThemeOnRegister = useCallback((userId: string) => {
    console.log('🆕 ThemeContext: Inicializando tema para novo usuário:', userId);
    const defaultTheme: Theme = 'light';
    
    try {
      // Salvar no localStorage
      saveUserTheme(userId, defaultTheme);
      
      // Aplicar tema
      setThemeState(defaultTheme);
      applyTheme(defaultTheme);
      
      // Salvar no backend (async)
      saveThemeToBackend(defaultTheme);
      
      console.log('✅ ThemeContext: Tema light inicializado para novo usuário');
    } catch (error) {
      console.error('❌ ThemeContext: Erro ao inicializar tema:', error);
      // Aplicar light mesmo se falhar
      setThemeState(defaultTheme);
      applyTheme(defaultTheme);
    }
  }, [applyTheme, saveThemeToBackend]);

  /**
   * Carrega tema do usuário
   */
  const loadUserTheme = useCallback((userId: string) => {
    console.log('👤 ThemeContext: Carregando tema do usuário:', userId);
    setIsLoading(true);
    
    // 1. Tentar carregar do localStorage primeiro
    const localTheme = loadUserThemeFromStorage(userId);
    if (localTheme) {
      setThemeState(localTheme);
      applyTheme(localTheme);
      console.log('📱 ThemeContext: Usando tema do localStorage:', localTheme);
      setIsLoading(false);
      return;
    }
    
    // 2. Se não tiver no localStorage, carregar do backend
    loadThemeFromBackend()
      .then(backendTheme => {
        // Salvar no localStorage
        saveUserTheme(userId, backendTheme);
        
        // Aplicar tema
        setThemeState(backendTheme);
        applyTheme(backendTheme);
        
        console.log('✅ ThemeContext: Tema do usuário carregado:', backendTheme);
      })
      .catch(error => {
        console.error('❌ ThemeContext: Erro ao carregar tema do usuário:', error);
        
        // Fallback final: light
        const fallbackTheme: Theme = 'light';
        setThemeState(fallbackTheme);
        applyTheme(fallbackTheme);
        saveUserTheme(userId, fallbackTheme);
        console.log('🆘 ThemeContext: Usando fallback light');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [applyTheme, loadThemeFromBackend]);

  /**
   * Muda tema e salva
   */
  const setTheme = useCallback((newTheme: Theme) => {
    console.log('🔄 ThemeContext: Mudando tema para:', newTheme);
    
    // Aplicar imediatamente
    setThemeState(newTheme);
    applyTheme(newTheme);
    
    // Salvar no localStorage se tiver userId
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        // Extrair userId do token
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload.sub;
        
        if (userId) {
          saveUserTheme(userId, newTheme);
          saveThemeToBackend(newTheme);
          console.log('✅ ThemeContext: Tema salvo para usuário:', userId);
        }
      } catch (error) {
        console.error('❌ ThemeContext: Erro ao salvar tema:', error);
      }
    }
  }, [applyTheme, saveThemeToBackend]);

  // Aplicar tema inicial (light) na inicialização
  useEffect(() => {
    console.log('🚀 ThemeContext: Inicializando com tema light');
    setThemeState('light');
    // NÃO aplicar tema aqui para evitar conflito com login
    // applyTheme('light');
  }, []);

  const value: ThemeContextType = {
    theme,
    setTheme,
    loadUserTheme,
    initThemeOnRegister,
    isLoading
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}