// Script final para testar correção do tema
// Execute no console do navegador

console.log('🧪 TESTE FINAL - CORREÇÃO DO TEMA');
console.log('=================================');

// Função para verificar estado atual
function checkState() {
  const isDark = document.documentElement.classList.contains('dark');
  const isLight = document.documentElement.classList.contains('light');
  const localStorageTheme = localStorage.getItem('darkMode');
  const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  
  console.log('📊 Estado Atual:');
  console.log('• HTML tem classe dark:', isDark);
  console.log('• HTML tem classe light:', isLight);
  console.log('• localStorage darkMode:', localStorageTheme);
  console.log('• HTML background (computed):', htmlBg);
  console.log('• Body background (computed):', bodyBg);
  
  return { isDark, isLight, localStorageTheme, htmlBg, bodyBg };
}

// Função para aplicar tema claro
function applyLightTheme() {
  console.log('☀️ Aplicando tema claro...');
  
  // Remover classes
  document.documentElement.classList.remove('dark', 'light');
  
  // Adicionar classe light
  document.documentElement.classList.add('light');
  
  // Aplicar estilos com !important
  document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
  document.documentElement.style.setProperty('color', '#000000', 'important');
  document.body.style.setProperty('background-color', '#ffffff', 'important');
  document.body.style.setProperty('color', '#000000', 'important');
  
  // Salvar no localStorage
  localStorage.setItem('darkMode', 'false');
  
  console.log('✅ Tema claro aplicado');
}

// Função para aplicar tema escuro
function applyDarkTheme() {
  console.log('🌙 Aplicando tema escuro...');
  
  // Remover classes
  document.documentElement.classList.remove('dark', 'light');
  
  // Adicionar classe dark
  document.documentElement.classList.add('dark');
  
  // Aplicar estilos com !important
  document.documentElement.style.setProperty('background-color', '#1a1a1a', 'important');
  document.documentElement.style.setProperty('color', '#e5e5e5', 'important');
  document.body.style.setProperty('background-color', '#1a1a1a', 'important');
  document.body.style.setProperty('color', '#e5e5e5', 'important');
  
  // Salvar no localStorage
  localStorage.setItem('darkMode', 'true');
  
  console.log('✅ Tema escuro aplicado');
}

// Função para testar toggle
function testToggle() {
  console.log('🔄 Testando toggle...');
  
  const currentState = checkState();
  
  if (currentState.isDark) {
    console.log('• Estado atual: escuro, mudando para claro');
    applyLightTheme();
  } else {
    console.log('• Estado atual: claro, mudando para escuro');
    applyDarkTheme();
  }
  
  setTimeout(() => {
    console.log('• Estado após toggle:');
    checkState();
  }, 100);
}

// Função para testar API
async function testAPI() {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.log('❌ Sem token, faça login primeiro');
    return false;
  }
  
  try {
    console.log('🧪 Testando API...');
    
    // Salvar tema claro
    const response = await fetch('http://localhost:4000/user/config', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ darkMode: false })
    });
    
    const data = await response.json();
    console.log('📋 API resposta:', data);
    
    return data.darkMode === false;
    
  } catch (error) {
    console.error('❌ Erro na API:', error);
    return false;
  }
}

// Executar teste completo
async function runCompleteTest() {
  console.log('1. Estado inicial:');
  checkState();
  
  console.log('\n2. Aplicando tema claro:');
  applyLightTheme();
  
  console.log('\n3. Estado após tema claro:');
  checkState();
  
  console.log('\n4. Testando toggle:');
  testToggle();
  
  console.log('\n5. Testando API:');
  const apiOk = await testAPI();
  console.log('API funcionou:', apiOk ? '✅' : '❌');
  
  console.log('\n6. Estado final:');
  checkState();
  
  console.log('\n🎉 Teste concluído!');
  console.log('Se o tema não mudou para claro, há um problema no CSS ou JavaScript.');
}

// Executar
runCompleteTest();

