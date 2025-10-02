/**
 * Módulo de persistência de tema por usuário
 * Gerencia localStorage com chaves por usuário: theme_user_{userId}
 */

export type Theme = 'light' | 'dark';

const THEME_KEY_PREFIX = 'theme_user_';

/**
 * Gera chave do localStorage para o tema de um usuário
 */
function getThemeKey(userId: string): string {
  return `${THEME_KEY_PREFIX}${userId}`;
}

/**
 * Salva tema do usuário no localStorage
 */
export function saveUserTheme(userId: string, theme: Theme): void {
  try {
    const key = getThemeKey(userId);
    localStorage.setItem(key, theme);
    console.log(`💾 ThemeStorage: Tema salvo para usuário ${userId}:`, theme);
  } catch (error) {
    console.error('❌ ThemeStorage: Erro ao salvar tema:', error);
    throw new Error('Falha ao salvar tema do usuário');
  }
}

/**
 * Carrega tema do usuário do localStorage
 */
export function loadUserTheme(userId: string): Theme | null {
  try {
    const key = getThemeKey(userId);
    const theme = localStorage.getItem(key) as Theme | null;
    console.log(`📖 ThemeStorage: Tema carregado para usuário ${userId}:`, theme);
    return theme;
  } catch (error) {
    console.error('❌ ThemeStorage: Erro ao carregar tema:', error);
    return null;
  }
}

/**
 * Remove tema do usuário do localStorage
 */
export function removeUserTheme(userId: string): void {
  try {
    const key = getThemeKey(userId);
    localStorage.removeItem(key);
    console.log(`🗑️ ThemeStorage: Tema removido para usuário ${userId}`);
  } catch (error) {
    console.error('❌ ThemeStorage: Erro ao remover tema:', error);
  }
}

/**
 * Lista todos os temas salvos (para debug)
 */
export function listAllThemes(): Record<string, Theme> {
  const themes: Record<string, Theme> = {};
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(THEME_KEY_PREFIX)) {
      const userId = key.replace(THEME_KEY_PREFIX, '');
      const theme = localStorage.getItem(key) as Theme;
      themes[userId] = theme;
    }
  }
  
  console.log('📋 ThemeStorage: Todos os temas salvos:', themes);
  return themes;
}

/**
 * Limpa todos os temas salvos (para debug)
 */
export function clearAllThemes(): void {
  const keysToRemove: string[] = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(THEME_KEY_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  
  keysToRemove.forEach(key => localStorage.removeItem(key));
  console.log('🧹 ThemeStorage: Todos os temas removidos');
}
