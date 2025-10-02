/**
 * Script de teste para verificar se o problema da recursão infinita foi resolvido
 * Execute no console do navegador
 */

console.log('🧪 TESTE DO TEMA CORRIGIDO');
console.log('==========================');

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

// Função para forçar tema light
function forceLight() {
  console.log('☀️ Forçando tema light...');
  document.documentElement.classList.remove('dark');
  document.documentElement.classList.add('light');
  document.documentElement.style.setProperty('background-color', '#ffffff', 'important');
  document.documentElement.style.setProperty('color', '#000000', 'important');
  document.body.style.setProperty('background-color', '#ffffff', 'important');
  document.body.style.setProperty('color', '#000000', 'important');
  document.body.style.backgroundColor = '#ffffff';
  document.body.style.color = '#000000';
  document.documentElement.style.backgroundColor = '#ffffff';
  document.documentElement.style.color = '#000000';
  console.log('✅ Tema light forçado');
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

// Executar teste
async function runTest() {
  console.log('1. Estado inicial:');
  checkState();
  
  console.log('\n2. Forçando tema light:');
  forceLight();
  checkState();
  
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
  console.log('Se não houve erro de "Maximum call stack size exceeded", o problema foi resolvido!');
}

// Executar teste
runTest();

