// Script para limpeza completa do storage
// Execute no console do navegador

console.log('🧹 INICIANDO LIMPEZA COMPLETA');
console.log('==============================');

// 1. Limpar localStorage
console.log('1. Limpando localStorage...');
const localStorageKeys = Object.keys(localStorage);
console.log('   Chaves encontradas:', localStorageKeys);
localStorage.clear();
console.log('   ✅ localStorage limpo');

// 2. Limpar sessionStorage
console.log('2. Limpando sessionStorage...');
const sessionStorageKeys = Object.keys(sessionStorage);
console.log('   Chaves encontradas:', sessionStorageKeys);
sessionStorage.clear();
console.log('   ✅ sessionStorage limpo');

// 3. Limpar cookies (se houver)
console.log('3. Limpando cookies...');
document.cookie.split(";").forEach(function(c) { 
    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
});
console.log('   ✅ cookies limpos');

// 4. Verificar estado do tema
console.log('4. Estado atual do tema:');
console.log('   Classe dark no HTML:', document.documentElement.classList.contains('dark'));
console.log('   darkMode no localStorage:', localStorage.getItem('darkMode'));

// 5. Aplicar tema escuro
console.log('5. Aplicando tema escuro...');
document.documentElement.classList.add('dark');
console.log('   ✅ Tema escuro aplicado');

// 6. Verificar final
console.log('6. Estado final:');
console.log('   Classe dark no HTML:', document.documentElement.classList.contains('dark'));
console.log('   localStorage vazio:', localStorage.length === 0);

console.log('🎉 LIMPEZA CONCLUÍDA!');
console.log('Recarregue a página para testar.');

