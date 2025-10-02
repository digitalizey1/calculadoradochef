/**
 * Script de teste para verificar se o tema está funcionando corretamente
 * Execute no console do navegador
 */

console.log('🧪 TESTE DO SISTEMA DE TEMA CORRIGIDO');
console.log('====================================');

// Função para verificar estado atual
function checkCurrentState() {
  const isDark = document.documentElement.classList.contains('dark');
  const isLight = document.documentElement.classList.contains('light');
  const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  
  return {
    isDark,
    isLight,
    htmlBg,
    bodyBg,
    currentTheme: isDark ? 'dark' : (isLight ? 'light' : 'unknown')
  };
}

// Função para verificar localStorage por usuário
function checkUserTheme(userId) {
  const key = `theme_user_${userId}`;
  const theme = localStorage.getItem(key);
  return { key, theme };
}

// Função para extrair userId do token
function getUserIdFromToken() {
  const token = localStorage.getItem('auth_token');
  if (!token) return null;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.sub;
  } catch (error) {
    console.error('Erro ao extrair userId:', error);
    return null;
  }
}

// Função para testar autenticação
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
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Login OK!');
      localStorage.setItem('auth_token', data.token);
      return { success: true, userId: getUserIdFromToken() };
    } else {
      console.log('❌ Login falhou, tentando registro...');
      
      const registerResponse = await fetch('http://localhost:4000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Teste',
          email: 'teste@teste.com',
          password: '123456'
        })
      });
      
      if (registerResponse.ok) {
        const data = await registerResponse.json();
        console.log('✅ Registro OK!');
        localStorage.setItem('auth_token', data.token);
        return { success: true, userId: getUserIdFromToken() };
      } else {
        console.log('❌ Registro falhou');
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
  const current = checkCurrentState();
  const newTheme = current.currentTheme === 'light' ? 'dark' : 'light';
  
  console.log(`🔄 Simulando mudança de tema: ${current.currentTheme} → ${newTheme}`);
  
  if (newTheme === 'dark') {
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
    document.documentElement.style.setProperty('background-color', '#1a1a1a', 'important');
    document.documentElement.style.setProperty('color', '#e5e5e5', 'important');
    document.body.style.setProperty('background-color', '#1a1a1a', 'important');
    document.body.style.setProperty('color', '#e5e5e5', 'important');
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
    document.documentElement.style.setProperty('color', '#000000', 'important');
    document.body.style.setProperty('background-color', '#ffffff', 'important');
    document.body.style.setProperty('color', '#000000', 'important');
  }
  
  console.log('✅ Tema alterado para:', newTheme);
}

// Função para forçar tema light
function forceLightTheme() {
  console.log('☀️ Forçando tema light...');
  document.documentElement.classList.remove('dark');
  document.documentElement.classList.add('light');
  document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
  document.documentElement.style.setProperty('color', '#000000', 'important');
  document.body.style.setProperty('background-color', '#ffffff', 'important');
  document.body.style.setProperty('color', '#000000', 'important');
  console.log('✅ Tema light forçado');
}

// Executar teste completo
async function runTest() {
  console.log('\n📋 TESTE 1: Estado inicial (deve ser light)');
  console.log('--------------------------------------------');
  const initialState = checkCurrentState();
  console.log('Estado inicial:', initialState);
  
  if (initialState.currentTheme === 'light') {
    console.log('✅ REQUISITO 1 ATENDIDO: Tela está light');
  } else {
    console.log('❌ REQUISITO 1 FALHOU: Tela não está light');
    console.log('🔧 Tentando corrigir...');
    forceLightTheme();
    const correctedState = checkCurrentState();
    console.log('Estado após correção:', correctedState);
  }
  
  console.log('\n📋 TESTE 2: Autenticação');
  console.log('-------------------------');
  const authResult = await testAuth();
  
  if (authResult.success) {
    console.log('✅ Autenticação bem-sucedida, userId:', authResult.userId);
    
    console.log('\n📋 TESTE 3: Tema do usuário');
    console.log('----------------------------');
    const userTheme = checkUserTheme(authResult.userId);
    console.log('Tema do usuário:', userTheme);
    
    console.log('\n📋 TESTE 4: Estado após login');
    console.log('-----------------------------');
    const afterLoginState = checkCurrentState();
    console.log('Estado após login:', afterLoginState);
    
    console.log('\n📋 TESTE 5: Mudança de tema');
    console.log('---------------------------');
    simulateThemeChange();
    const afterChangeState = checkCurrentState();
    console.log('Estado após mudança:', afterChangeState);
    
    console.log('\n📋 TESTE 6: Persistência no localStorage');
    console.log('----------------------------------------');
    const updatedUserTheme = checkUserTheme(authResult.userId);
    console.log('Tema atualizado no localStorage:', updatedUserTheme);
    
  } else {
    console.log('❌ Falha na autenticação');
  }
  
  console.log('\n🎉 TESTE CONCLUÍDO!');
  console.log('===================');
  console.log('Verifique se:');
  console.log('1. ✅ Tela de login está sempre light');
  console.log('2. ✅ Após login, tema é carregado do usuário');
  console.log('3. ✅ Mudança de tema é salva');
  console.log('4. ✅ Tema persiste entre logins');
}

// Executar teste
runTest();

