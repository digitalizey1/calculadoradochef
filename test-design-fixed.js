/**
 * Script de teste para verificar se o design está funcionando corretamente
 * Execute no console do navegador
 */

console.log('🎨 TESTE DO DESIGN CORRIGIDO');
console.log('============================');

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
      return { success: true, userId: data.id };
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
        return { success: true, userId: data.id };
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

// Função para verificar se há estilos problemáticos
function checkProblematicStyles() {
  console.log('🔍 Verificando estilos problemáticos...');
  
  // Verificar se há estilos !important desnecessários
  const allElements = document.querySelectorAll('*');
  let problematicCount = 0;
  
  allElements.forEach(el => {
    const computedStyle = getComputedStyle(el);
    if (computedStyle.backgroundColor === 'rgb(255, 255, 255)' && 
        computedStyle.color === 'rgb(0, 0, 0)' && 
        !el.classList.contains('light')) {
      problematicCount++;
    }
  });
  
  if (problematicCount > 10) {
    console.log('⚠️ Muitos elementos com estilos forçados:', problematicCount);
  } else {
    console.log('✅ Estilos parecem normais');
  }
  
  return problematicCount;
}

// Executar teste
async function runTest() {
  console.log('1. Estado inicial:');
  checkState();
  
  console.log('\n2. Verificando estilos problemáticos:');
  const problematicCount = checkProblematicStyles();
  
  console.log('\n3. Testando autenticação:');
  const authResult = await testAuth();
  
  if (authResult.success) {
    console.log('✅ Autenticação bem-sucedida, userId:', authResult.userId);
    
    console.log('\n4. Estado após login:');
    checkState();
    
    console.log('\n5. Verificando localStorage:');
    const userTheme = localStorage.getItem(`theme_user_${authResult.userId}`);
    console.log('Tema do usuário no localStorage:', userTheme);
    
  } else {
    console.log('❌ Falha na autenticação');
  }
  
  console.log('\n🎉 Teste concluído!');
  console.log('Verifique se:');
  console.log('• O design está normal (não estragado)');
  console.log('• A tela de login está light');
  console.log('• O tema funciona corretamente');
  console.log('• Não há muitos elementos com estilos forçados');
}

// Executar teste
runTest();

