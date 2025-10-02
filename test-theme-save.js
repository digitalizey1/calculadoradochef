// Script para testar salvamento do tema
// Execute no console do navegador

console.log('🧪 TESTE DE SALVAMENTO DO TEMA');
console.log('===============================');

// Função para fazer requisição autenticada
async function apiRequest(endpoint, method = 'GET', body = null) {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    throw new Error('Token não encontrado - faça login primeiro');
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
    const errorText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errorText}`);
  }

  return response.json();
}

// Função para testar salvamento de tema
async function testThemeSave() {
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
    console.log('📋 Configurações atuais:', currentConfig);

    console.log('3. Salvando tema claro...');
    const saveResult = await apiRequest('/user/config', 'PUT', { darkMode: false });
    console.log('📋 Resultado do salvamento:', saveResult);

    console.log('4. Verificando se foi salvo...');
    const verifyConfig = await apiRequest('/user/config');
    console.log('📋 Verificação:', verifyConfig);

    if (verifyConfig.darkMode === false) {
      console.log('✅ Tema claro salvo com sucesso!');
    } else {
      console.log('❌ Tema não foi salvo corretamente');
    }

    console.log('5. Salvando tema escuro...');
    const saveDarkResult = await apiRequest('/user/config', 'PUT', { darkMode: true });
    console.log('📋 Resultado do salvamento escuro:', saveDarkResult);

    console.log('6. Verificando se foi salvo...');
    const verifyDarkConfig = await apiRequest('/user/config');
    console.log('📋 Verificação escuro:', verifyDarkConfig);

    if (verifyDarkConfig.darkMode === true) {
      console.log('✅ Tema escuro salvo com sucesso!');
    } else {
      console.log('❌ Tema escuro não foi salvo corretamente');
    }

    console.log('🎉 Teste de salvamento concluído!');

  } catch (error) {
    console.error('❌ ERRO NO TESTE:', error);
  }
}

// Função para testar login primeiro
async function testLoginFirst() {
  try {
    console.log('🔑 Testando login...');
    const response = await fetch('http://localhost:4000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'teste@teste.com',
        password: '123456'
      })
    });
    
    const data = await response.json();
    console.log('📋 Resposta do login:', data);
    
    if (response.ok) {
      console.log('✅ Login OK!');
      localStorage.setItem('auth_token', data.token);
      console.log('✅ Token salvo no localStorage');
      return true;
    } else {
      console.log('❌ Erro no login, tentando registro...');
      
      // Tentar registro
      const registerResponse = await fetch('http://localhost:4000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Teste',
          email: 'teste@teste.com',
          password: '123456'
        })
      });
      
      const registerData = await registerResponse.json();
      console.log('📋 Resposta do registro:', registerData);
      
      if (registerResponse.ok) {
        console.log('✅ Registro OK!');
        localStorage.setItem('auth_token', registerData.token);
        console.log('✅ Token salvo no localStorage');
        return true;
      } else {
        console.log('❌ Erro no registro:', registerData.error);
        return false;
      }
    }
  } catch (error) {
    console.log('❌ Erro:', error.message);
    return false;
  }
}

// Executar teste completo
async function runCompleteTest() {
  console.log('🚀 Iniciando teste completo...');
  
  const loginOk = await testLoginFirst();
  if (loginOk) {
    await testThemeSave();
  } else {
    console.log('❌ Não foi possível fazer login/registro');
  }
}

// Executar
runCompleteTest();

