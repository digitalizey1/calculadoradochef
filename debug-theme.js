// Script para debug do tema
// Execute no console do navegador

console.log('🔍 DEBUG DO TEMA');
console.log('================');

// 1. Verificar estado atual do DOM
console.log('1. Classe dark no HTML:', document.documentElement.classList.contains('dark'));

// 2. Verificar localStorage
console.log('2. darkMode no localStorage:', localStorage.getItem('darkMode'));

// 3. Verificar token
console.log('3. Token no localStorage:', localStorage.getItem('auth_token'));

// 4. Simular mudança de tema
function testThemeToggle() {
  const isDark = document.documentElement.classList.contains('dark');
  console.log('4. Tema atual:', isDark ? 'escuro' : 'claro');
  
  if (isDark) {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('darkMode', 'false');
    console.log('   → Mudou para claro');
  } else {
    document.documentElement.classList.add('dark');
    localStorage.setItem('darkMode', 'true');
    console.log('   → Mudou para escuro');
  }
}

// 5. Função para limpar tudo
function clearAll() {
  localStorage.clear();
  document.documentElement.classList.add('dark');
  console.log('5. Limpeza completa - tema resetado para escuro');
}

console.log('Funções disponíveis:');
console.log('- testThemeToggle() - alternar tema');
console.log('- clearAll() - limpar tudo e resetar');

