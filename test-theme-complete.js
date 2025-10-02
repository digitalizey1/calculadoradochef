// Script de teste completo para o novo sistema de tema
// Execute no console do navegador

console.log('🧪 TESTE COMPLETO DO SISTEMA DE TEMA');
console.log('====================================');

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

// Função para verificar localStorage por usuário
function checkUserTheme(userId) {
  const key = `theme_user_${userId}`;
  const theme = localStorage.getItem(key);
  console.log(`📱 Tema do usuário ${userId}:`, theme);
  return theme;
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
    
    // Buscar configurações
    const getResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getData = await getResponse.json();
    console.log('📋 Configurações atuais:', getData);
    
    // Salvar tema escuro
    const putResponse = await fetch('http://localhost:4000/user/config', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ darkMode: true })
    });
    const putData = await putResponse.json();
    console.log('📋 Tema escuro salvo:', putData);
    
    // Verificar se foi salvo
    const verifyResponse = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const verifyData = await verifyResponse.json();
    console.log('📋 Verificação:', verifyData);
    
    return verifyData.darkMode === true;
    
  } catch (error) {
    console.error('❌ Erro na API:', error);
    return false;
  }
}

// Função para testar login/registro
async function testAuth() {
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
      
      // Extrair userId
      const payload = JSON.parse(atob(data.token.split('.')[1]));
      const userId = payload.sub;
      console.log('👤 UserId:', userId);
      
      return { success: true, userId, token: data.token };
    } else {
      console.log('❌ Login falhou, tentando registro...');
      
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
        
        // Extrair userId
        const payload = JSON.parse(atob(registerData.token.split('.')[1]));
        const userId = payload.sub;
        console.log('👤 UserId:', userId);
        
        return { success: true, userId, token: registerData.token };
      } else {
        console.log('❌ Registro falhou:', registerData.error);
        return { success: false };
      }
    }
  } catch (error) {
    console.log('❌ Erro:', error.message);
    return { success: false };
  }
}

// Função para simular mudança de tema
function simulateThemeChange() {
  console.log('🔄 Simulando mudança de tema...');
  
  const currentState = checkState();
  
  if (currentState.isDark) {
    console.log('• Mudando para tema claro');
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
    document.documentElement.style.setProperty('color', '#000000', 'important');
    document.body.style.setProperty('background-color', '#ffffff', 'important');
    document.body.style.setProperty('color', '#000000', 'important');
  } else {
    console.log('• Mudando para tema escuro');
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    document.documentElement.style.setProperty('background-color', '#1a1a1a', 'important');
    document.documentElement.style.setProperty('color', '#e5e5e5', 'important');
    document.body.style.setProperty('background-color', '#1a1a1a', 'important');
    document.body.style.setProperty('color', '#e5e5e5', 'important');
  }
  
  console.log('• Estado após mudança:');
  checkState();
}

// Executar teste completo
async function runCompleteTest() {
  console.log('1. Estado inicial:');
  checkState();
  
  console.log('\n2. Testando autenticação:');
  const authResult = await testAuth();
  
  if (authResult.success) {
    console.log('✅ Autenticação bem-sucedida');
    
    console.log('\n3. Verificando tema do usuário:');
    checkUserTheme(authResult.userId);
    
    console.log('\n4. Testando API:');
    const apiOk = await testAPI();
    console.log('API funcionou:', apiOk ? '✅' : '❌');
    
    console.log('\n5. Simulando mudança de tema:');
    simulateThemeChange();
    
    console.log('\n6. Estado final:');
    checkState();
    
  } else {
    console.log('❌ Falha na autenticação');
  }
  
  console.log('\n🎉 Teste concluído!');
  console.log('Verifique se:');
  console.log('• Tela de login está sempre clara');
  console.log('• Após login, tema é carregado do usuário');
  console.log('• Mudança de tema é salva');
  console.log('• Tema persiste entre logins');
}

// Executar
runCompleteTest();

