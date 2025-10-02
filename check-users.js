// Script para verificar usuários no banco
// Execute no console do navegador

console.log('🔍 VERIFICANDO USUÁRIOS NO BANCO');
console.log('================================');

// Função para verificar se o backend está rodando
async function checkBackend() {
  try {
    const response = await fetch('http://localhost:4000/health');
    const data = await response.text();
    console.log('✅ Backend está rodando:', data);
    return true;
  } catch (error) {
    console.log('❌ Backend não está rodando:', error.message);
    return false;
  }
}

// Função para testar login
async function testLogin() {
  try {
    console.log('🧪 Testando login...');
    
    const response = await fetch('http://localhost:4000/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'teste@teste.com',
        password: '123456'
      })
    });
    
    const data = await response.json();
    console.log('📋 Resposta do login:', data);
    
    if (response.ok) {
      console.log('✅ Login funcionou!');
      return data.token;
    } else {
      console.log('❌ Login falhou:', data.error);
      return null;
    }
  } catch (error) {
    console.log('❌ Erro no login:', error.message);
    return null;
  }
}

// Função para testar registro
async function testRegister() {
  try {
    console.log('🧪 Testando registro...');
    
    const response = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Usuário Teste',
        email: 'teste@teste.com',
        password: '123456'
      })
    });
    
    const data = await response.json();
    console.log('📋 Resposta do registro:', data);
    
    if (response.ok) {
      console.log('✅ Registro funcionou!');
      return data.token;
    } else {
      console.log('❌ Registro falhou:', data.error);
      return null;
    }
  } catch (error) {
    console.log('❌ Erro no registro:', error.message);
    return null;
  }
}

// Executar verificações
async function runChecks() {
  console.log('1. Verificando backend...');
  const backendOk = await checkBackend();
  
  if (!backendOk) {
    console.log('❌ Backend não está rodando. Inicie o backend primeiro.');
    return;
  }
  
  console.log('2. Testando login...');
  const loginToken = await testLogin();
  
  if (!loginToken) {
    console.log('3. Login falhou, testando registro...');
    const registerToken = await testRegister();
    
    if (registerToken) {
      console.log('✅ Usuário criado com sucesso!');
      localStorage.setItem('auth_token', registerToken);
      console.log('✅ Token salvo no localStorage');
    } else {
      console.log('❌ Não foi possível criar usuário');
    }
  } else {
    console.log('✅ Login funcionou!');
    localStorage.setItem('auth_token', loginToken);
    console.log('✅ Token salvo no localStorage');
  }
}

// Executar
runChecks();

