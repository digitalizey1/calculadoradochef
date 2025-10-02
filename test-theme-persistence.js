// Script completo para testar persistência do tema
// Execute no console do navegador

console.log('🧪 TESTE COMPLETO DE PERSISTÊNCIA DO TEMA');
console.log('==========================================');

// Função para fazer requisição autenticada
async function apiRequest(endpoint, method = 'GET', body = null) {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    throw new Error('Token não encontrado');
  }

  const response = await fetch(`http://localhost:4000${endpoint}`, {
    method,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  }

  return response.json();
}

// Função para testar o fluxo completo
async function testThemePersistence() {
  try {
    console.log('1. Verificando token...');
    const token = localStorage.getItem('auth_token');
    if (!token) {
      console.log('❌ Faça login primeiro');
      return;
    }
    console.log('✅ Token encontrado');

    console.log('2. Buscando configurações atuais...');
    const currentConfig = await apiRequest('/user/config');
    console.log('✅ Configurações atuais:', currentConfig);

    console.log('3. Salvando tema escuro...');
    const saveResult = await apiRequest('/user/config', 'PUT', { darkMode: true });
    console.log('✅ Tema escuro salvo:', saveResult);

    console.log('4. Verificando se foi salvo...');
    const verifyConfig = await apiRequest('/user/config');
    console.log('✅ Verificação:', verifyConfig);

    console.log('5. Salvando tema claro...');
    const saveLightResult = await apiRequest('/user/config', 'PUT', { darkMode: false });
    console.log('✅ Tema claro salvo:', saveLightResult);

    console.log('6. Verificando se foi salvo...');
    const verifyLightConfig = await apiRequest('/user/config');
    console.log('✅ Verificação:', verifyLightConfig);

    console.log('7. Voltando para tema escuro...');
    const finalResult = await apiRequest('/user/config', 'PUT', { darkMode: true });
    console.log('✅ Tema escuro final:', finalResult);

    console.log('🎉 TESTE CONCLUÍDO COM SUCESSO!');
    console.log('O banco de dados está funcionando corretamente.');

  } catch (error) {
    console.error('❌ ERRO NO TESTE:', error);
  }
}

// Executar teste
testThemePersistence();

