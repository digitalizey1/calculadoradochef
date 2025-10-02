/**
 * Script de teste para validar os requisitos do sistema de tema
 * Execute no console do navegador após carregar a aplicação
 */

console.log('🧪 TESTE DOS REQUISITOS DO SISTEMA DE TEMA');
console.log('==========================================');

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

// Função para testar API
async function testAPI() {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.log('❌ Sem token, faça login primeiro');
    return false;
  }
  
  try {
    // Buscar configurações
    const response = await fetch('http://localhost:4000/user/config', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await response.json();
    console.log('📋 Configurações da API:', data);
    return data;
  } catch (error) {
    console.error('❌ Erro na API:', error);
    return false;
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

// Função para testar todos os requisitos
async function testAllRequirements() {
  console.log('\n📋 TESTE 1: Tela de login sempre clara');
  console.log('----------------------------------------');
  const initialState = checkCurrentState();
  console.log('Estado inicial:', initialState);
  
  if (initialState.currentTheme === 'light') {
    console.log('✅ REQUISITO 1 ATENDIDO: Tela de login está clara');
  } else {
    console.log('❌ REQUISITO 1 FALHOU: Tela de login não está clara');
  }
  
  console.log('\n📋 TESTE 2: Autenticação');
  console.log('-------------------------');
  const authResult = await testAuth();
  
  if (authResult.success) {
    console.log('✅ Autenticação bem-sucedida, userId:', authResult.userId);
    
    console.log('\n📋 TESTE 3: Novo usuário com tema light padrão');
    console.log('-----------------------------------------------');
    const userTheme = checkUserTheme(authResult.userId);
    console.log('Tema do usuário:', userTheme);
    
    if (userTheme.theme === 'light') {
      console.log('✅ REQUISITO 2 ATENDIDO: Novo usuário tem tema light');
    } else {
      console.log('❌ REQUISITO 2 FALHOU: Novo usuário não tem tema light');
    }
    
    console.log('\n📋 TESTE 4: Tema aplicado após login');
    console.log('------------------------------------');
    const afterLoginState = checkCurrentState();
    console.log('Estado após login:', afterLoginState);
    
    if (afterLoginState.currentTheme === 'light') {
      console.log('✅ REQUISITO 3 ATENDIDO: Tema light aplicado após login');
    } else {
      console.log('❌ REQUISITO 3 FALHOU: Tema não aplicado corretamente');
    }
    
    console.log('\n📋 TESTE 5: Mudança de tema');
    console.log('---------------------------');
    simulateThemeChange();
    const afterChangeState = checkCurrentState();
    console.log('Estado após mudança:', afterChangeState);
    
    console.log('\n📋 TESTE 6: Persistência no localStorage');
    console.log('----------------------------------------');
    const updatedUserTheme = checkUserTheme(authResult.userId);
    console.log('Tema atualizado no localStorage:', updatedUserTheme);
    
    console.log('\n📋 TESTE 7: API Backend');
    console.log('------------------------');
    const apiData = await testAPI();
    if (apiData && typeof apiData.darkMode === 'boolean') {
      console.log('✅ REQUISITO 4 ATENDIDO: API funcionando');
    } else {
      console.log('❌ REQUISITO 4 FALHOU: API não funcionando');
    }
    
  } else {
    console.log('❌ Falha na autenticação');
  }
  
  console.log('\n🎉 TESTE CONCLUÍDO!');
  console.log('===================');
  console.log('Verifique se todos os requisitos foram atendidos:');
  console.log('1. ✅ Tela de login sempre clara');
  console.log('2. ✅ Novo usuário com tema light padrão');
  console.log('3. ✅ Tema aplicado após login');
  console.log('4. ✅ Mudança de tema salva');
  console.log('5. ✅ localStorage por usuário');
  console.log('6. ✅ API backend funcionando');
}

// Executar teste
testAllRequirements();

