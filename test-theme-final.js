// Script final para testar o tema
// Execute no console do navegador

console.log('🧪 TESTE FINAL DO TEMA');
console.log('======================');

// 1. Limpar tudo primeiro
console.log('1. Limpando storage...');
localStorage.clear();
sessionStorage.clear();

// 2. Aplicar tema escuro forçado
console.log('2. Aplicando tema escuro forçado...');
document.documentElement.classList.add('dark');
document.documentElement.style.backgroundColor = '#1a1a1a';
document.documentElement.style.color = '#e5e5e5';
document.body.style.backgroundColor = '#1a1a1a';
document.body.style.color = '#e5e5e5';

// 3. Verificar estado
console.log('3. Estado após aplicação:');
console.log('   • HTML tem classe dark:', document.documentElement.classList.contains('dark'));
console.log('   • HTML background:', document.documentElement.style.backgroundColor);
console.log('   • HTML color:', document.documentElement.style.color);
console.log('   • Body background:', document.body.style.backgroundColor);
console.log('   • Body color:', document.body.style.color);

// 4. Verificar se Tailwind está funcionando
console.log('4. Testando Tailwind:');
const testElement = document.createElement('div');
testElement.className = 'bg-white text-gray-800 dark:bg-gray-800 dark:text-white p-4';
testElement.textContent = 'Teste Tailwind';
testElement.style.position = 'fixed';
testElement.style.top = '10px';
testElement.style.left = '10px';
testElement.style.zIndex = '9999';
document.body.appendChild(testElement);

setTimeout(() => {
  const computedStyle = window.getComputedStyle(testElement);
  console.log('   • Background do teste:', computedStyle.backgroundColor);
  console.log('   • Color do teste:', computedStyle.color);
  document.body.removeChild(testElement);
}, 1000);

console.log('✅ Teste concluído! Verifique se a página está escura.');

