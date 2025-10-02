// Script simples para testar login
// Execute no console do navegador

console.log('🧪 TESTE SIMPLES DE LOGIN');
console.log('=========================');

// 1. Verificar se backend está rodando
async function testBackend() {
  try {
    const response = await fetch('http://localhost:4000/health');
    const data = await response.json();
    console.log('✅ Backend OK:', data);
    return true;
  } catch (error) {
    console.log('❌ Backend não está rodando:', error.message);
    return false;
  }
}

// 2. Testar registro de usuário
async function testRegister() {
  try {
    console.log('📝 Testando registro...');
    const response = await fetch('http://localhost:4000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Teste',
        email: 'teste@teste.com',
        password: '123456'
      })
    });
    
    const data = await response.json();
    console.log('📋 Resposta do registro:', data);
    
    if (response.ok) {
      console.log('✅ Usuário criado!');
      localStorage.setItem('auth_token', data.token);
      console.log('✅ Token salvo no localStorage');
      return true;
    } else {
      console.log('❌ Erro no registro:', data.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Erro:', error.message);
    return false;
  }
}

// 3. Testar login
async function testLogin() {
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
      console.log('❌ Erro no login:', data.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Erro:', error.message);
    return false;
  }
}

// Executar testes
async function runTests() {
  console.log('1. Verificando backend...');
  const backendOk = await testBackend();
  
  if (!backendOk) {
    console.log('❌ Backend não está rodando. Execute: npm run dev');
    return;
  }
  
  console.log('2. Testando login...');
  const loginOk = await testLogin();
  
  if (!loginOk) {
    console.log('3. Login falhou, tentando registro...');
    const registerOk = await testRegister();
    
    if (registerOk) {
      console.log('✅ Usuário criado e logado!');
    } else {
      console.log('❌ Falha total');
    }
  } else {
    console.log('✅ Login funcionou!');
  }
  
  console.log('🎉 Teste concluído!');
}

// Executar
runTests();

