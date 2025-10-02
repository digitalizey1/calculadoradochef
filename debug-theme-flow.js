// Script para debug do fluxo do tema
// Execute no console do navegador

console.log('🔍 DEBUG DO FLUXO DO TEMA');
console.log('==========================');

// Função para verificar estado atual
function checkCurrentState() {
  console.log('📊 Estado Atual:');
  console.log('• Token:', localStorage.getItem('auth_token') ? '✅' : '❌');
  console.log('• darkMode localStorage:', localStorage.getItem('darkMode'));
  console.log('• HTML tem classe dark:', document.documentElement.classList.contains('dark'));
  console.log('• HTML background:', document.documentElement.style.backgroundColor);
  console.log('• Body background:', document.body.style.backgroundColor);
}

// Função para simular mudança de tema
function simulateThemeChange() {
  console.log('🔄 Simulando mudança de tema...');
  
  const currentDark = document.documentElement.classList.contains('dark');
  const newTheme = !currentDark;
  
  console.log('• Tema atual:', currentDark ? 'escuro' : 'claro');
  console.log('• Mudando para:', newTheme ? 'escuro' : 'claro');
  
  if (newTheme) {
    document.documentElement.classList.add('dark');
    document.documentElement.style.backgroundColor = '#1a1a1a';
    document.documentElement.style.color = '#e5e5e5';
    document.body.style.backgroundColor = '#1a1a1a';
    document.body.style.color = '#e5e5e5';
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.backgroundColor = '#ffffff';
    document.documentElement.style.color = '#000000';
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
  }
  
  localStorage.setItem('darkMode', String(newTheme));
  console.log('• Tema aplicado e salvo no localStorage');
}

// Função para testar API
async function testAPI() {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.log('❌ Sem token, faça login primeiro');
    return;
  }
  
  try {
    console.log('🧪 Testando API...');
    
    // Buscar configurações
    const getResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getData = await getResponse.json();
    console.log('📋 GET /user/config:', getData);
    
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
    console.log('📋 PUT /user/config (claro):', putData);
    
    // Verificar se foi salvo
    const verifyResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const verifyData = await verifyResponse.json();
    console.log('📋 Verificação:', verifyData);
    
    if (verifyData.darkMode === false) {
      console.log('✅ API funcionando corretamente!');
    } else {
      console.log('❌ API não está salvando corretamente');
    }
    
  } catch (error) {
    console.error('❌ Erro na API:', error);
  }
}

// Função para simular logout/login
function simulateLogoutLogin() {
  console.log('🔄 Simulando logout/login...');
  
  // Simular logout
  localStorage.removeItem('auth_token');
  console.log('• Token removido (logout simulado)');
  
  // Simular login
  const token = 'token_simulado';
  localStorage.setItem('auth_token', token);
  console.log('• Token adicionado (login simulado)');
  
  // Verificar se tema foi mantido
  const savedTheme = localStorage.getItem('darkMode');
  console.log('• Tema salvo no localStorage:', savedTheme);
  
  if (savedTheme) {
    const isDark = savedTheme === 'true';
    console.log('• Aplicando tema salvo:', isDark ? 'escuro' : 'claro');
    
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#1a1a1a';
      document.documentElement.style.color = '#e5e5e5';
      document.body.style.backgroundColor = '#1a1a1a';
      document.body.style.color = '#e5e5e5';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#ffffff';
      document.documentElement.style.color = '#000000';
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    }
  }
}

// Executar debug
console.log('1. Estado inicial:');
checkCurrentState();

console.log('\n2. Simulando mudança de tema:');
simulateThemeChange();

console.log('\n3. Estado após mudança:');
checkCurrentState();

console.log('\n4. Testando API:');
testAPI();

console.log('\n5. Simulando logout/login:');
simulateLogoutLogin();

console.log('\n6. Estado final:');
checkCurrentState();

console.log('\n🎉 Debug concluído!');

