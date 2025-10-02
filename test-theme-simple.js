/**
 * Script de teste simples para verificar se o tema está funcionando
 * Execute no console do navegador
 */

console.log('🧪 TESTE SIMPLES DO TEMA');
console.log('========================');

// Função para verificar estado atual
function checkState() {
  const isDark = document.documentElement.classList.contains('dark');
  const isLight = document.documentElement.classList.contains('light');
  const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  
  console.log('📊 Estado Atual:');
  console.log('• HTML tem classe dark:', isDark);
  console.log('• HTML tem classe light:', isLight);
  console.log('• HTML background:', htmlBg);
  console.log('• Body background:', bodyBg);
  
  return { isDark, isLight, htmlBg, bodyBg };
}

// Função para forçar tema light
function forceLight() {
  console.log('☀️ Forçando tema light...');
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
}

// Função para forçar tema dark
function forceDark() {
  console.log('🌙 Forçando tema dark...');
  document.documentElement.classList.remove('light');
  document.documentElement.classList.add('dark');
  document.documentElement.style.setProperty('background-color', '#1a1a1a', 'important');
  document.documentElement.style.setProperty('color', '#e5e5e5', 'important');
  document.body.style.setProperty('background-color', '#1a1a1a', 'important');
  document.body.style.setProperty('color', '#e5e5e5', 'important');
  document.body.style.backgroundColor = '#1a1a1a';
  document.body.style.color = '#e5e5e5';
  document.documentElement.style.backgroundColor = '#1a1a1a';
  document.documentElement.style.color = '#e5e5e5';
  console.log('✅ Tema dark forçado');
}

// Executar teste
console.log('1. Estado inicial:');
checkState();

console.log('\n2. Forçando tema light:');
forceLight();
checkState();

console.log('\n3. Forçando tema dark:');
forceDark();
checkState();

console.log('\n4. Voltando para light:');
forceLight();
checkState();

console.log('\n🎉 Teste concluído!');
console.log('Se o tema light não está sendo aplicado, há um problema no CSS ou JavaScript.');

