// Script para testar toggle do tema
// Execute no console do navegador

console.log('🧪 TESTE DE TOGGLE DO TEMA');
console.log('===========================');

// Função para verificar estado atual
function checkThemeState() {
  const isDark = document.documentElement.classList.contains('dark');
  const localStorageTheme = localStorage.getItem('darkMode');
  const htmlBg = document.documentElement.style.backgroundColor;
  const bodyBg = document.body.style.backgroundColor;
  
  console.log('📊 Estado Atual:');
  console.log('• HTML tem classe dark:', isDark);
  console.log('• localStorage darkMode:', localStorageTheme);
  console.log('• HTML background:', htmlBg);
  console.log('• Body background:', bodyBg);
  
  return { isDark, localStorageTheme, htmlBg, bodyBg };
}

// Função para aplicar tema claro
function applyLightTheme() {
  console.log('☀️ Aplicando tema claro...');
  
  // Remover classe dark
  document.documentElement.classList.remove('dark');
  
  // Aplicar estilos claros
  document.documentElement.style.backgroundColor = '#ffffff';
  document.documentElement.style.color = '#000000';
  document.body.style.backgroundColor = '#ffffff';
  document.body.style.color = '#000000';
  
  // Salvar no localStorage
  localStorage.setItem('darkMode', 'false');
  
  console.log('✅ Tema claro aplicado');
}

// Função para aplicar tema escuro
function applyDarkTheme() {
  console.log('🌙 Aplicando tema escuro...');
  
  // Adicionar classe dark
  document.documentElement.classList.add('dark');
  
  // Aplicar estilos escuros
  document.documentElement.style.backgroundColor = '#1a1a1a';
  document.documentElement.style.color = '#e5e5e5';
  document.body.style.backgroundColor = '#1a1a1a';
  document.body.style.color = '#e5e5e5';
  
  // Salvar no localStorage
  localStorage.setItem('darkMode', 'true');
  
  console.log('✅ Tema escuro aplicado');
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
    
    // Buscar configurações atuais
    const getResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getData = await getResponse.json();
    console.log('📋 Configurações atuais:', getData);
    
    // Salvar tema claro
    const putResponse = await fetch('http://localhost:4000/user/config', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ darkMode: false })
    });
    const putData = await putResponse.json();
    console.log('📋 Tema claro salvo:', putData);
    
    // Verificar se foi salvo
    const verifyResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const verifyData = await verifyResponse.json();
    console.log('📋 Verificação:', verifyData);
    
    return verifyData.darkMode === false;
    
  } catch (error) {
    console.error('❌ Erro na API:', error);
    return false;
  }
}

// Função para simular o hook useTheme
function simulateThemeHook() {
  console.log('🔄 Simulando hook useTheme...');
  
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.log('❌ Sem token, não simulando hook');
    return;
  }
  
  // Simular carregamento do servidor
  fetch('http://localhost:4000/user/config', {
    headers: { 'Authorization': `Bearer ${token}` }
  })
  .then(response => response.json())
  .then(config => {
    console.log('🌙 Hook: Tema do servidor:', config.darkMode);
    
    if (config.darkMode) {
      applyDarkTheme();
    } else {
      applyLightTheme();
    }
    
    console.log('🌙 Hook: Tema aplicado do servidor:', config.darkMode);
  })
  .catch(error => {
    console.error('❌ Hook: Erro ao carregar do servidor:', error);
  });
}

// Executar teste completo
async function runTest() {
  console.log('1. Estado inicial:');
  checkThemeState();
  
  console.log('\n2. Aplicando tema claro manualmente:');
  applyLightTheme();
  
  console.log('\n3. Estado após aplicação manual:');
  checkThemeState();
  
  console.log('\n4. Testando API:');
  const apiOk = await testAPI();
  console.log('API funcionou:', apiOk ? '✅' : '❌');
  
  console.log('\n5. Simulando hook useTheme:');
  simulateThemeHook();
  
  setTimeout(() => {
    console.log('\n6. Estado final:');
    checkThemeState();
  }, 1000);
}

// Executar
runTest();

