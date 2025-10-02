/**
 * Script para limpar localStorage e forçar refresh
 * Execute no console do navegador
 */

console.log('🧹 LIMPANDO E REFRESHANDO');
console.log('==========================');

// Limpar localStorage
console.log('1. Limpando localStorage...');
localStorage.clear();
console.log('✅ localStorage limpo');

// Limpar sessionStorage
console.log('2. Limpando sessionStorage...');
sessionStorage.clear();
console.log('✅ sessionStorage limpo');

// Forçar tema light
console.log('3. Forçando tema light...');
document.documentElement.classList.remove('dark');
document.documentElement.classList.add('light');
document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
document.documentElement.style.setProperty('color', '#000000', 'important');
document.body.style.setProperty('background-color', '#ffffff', 'important');
document.body.style.setProperty('color', '#000000', 'important');
document.body.style.backgroundColor = '#ffffff';
document.body.style.color = '#000000';
document.documentElement.style.backgroundColor = '#ffffff';
document.documentElement.style.color = '#000000';
console.log('✅ Tema light forçado');

// Verificar estado
console.log('4. Estado atual:');
const isDark = document.documentElement.classList.contains('dark');
const isLight = document.documentElement.classList.contains('light');
const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
const bodyBg = getComputedStyle(document.body).backgroundColor;

console.log('• HTML tem classe dark:', isDark);
console.log('• HTML tem classe light:', isLight);
console.log('• HTML background:', htmlBg);
console.log('• Body background:', bodyBg);

if (isLight && htmlBg.includes('255, 255, 255')) {
  console.log('✅ Tema light aplicado com sucesso!');
} else {
  console.log('❌ Tema light não foi aplicado corretamente');
  console.log('🔧 Tentando corrigir...');
  
  // Aplicar novamente
  document.documentElement.classList.remove('dark');
  document.documentElement.classList.add('light');
  document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
  document.documentElement.style.setProperty('color', '#000000', 'important');
  document.body.style.setProperty('background-color', '#ffffff', 'important');
  document.body.style.setProperty('color', '#000000', 'important');
  document.body.style.backgroundColor = '#ffffff';
  document.body.style.color = '#000000';
  document.documentElement.style.backgroundColor = '#ffffff';
  document.documentElement.style.color = '#000000';
  
  console.log('✅ Tema light reaplicado');
}

console.log('\n5. Recarregando página...');
setTimeout(() => {
  window.location.reload();
}, 1000);

