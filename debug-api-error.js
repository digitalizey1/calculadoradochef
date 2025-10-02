/**
 * Script de debug para investigar o erro "api is not defined"
 * Execute no console do navegador
 */

console.log('🔍 DEBUG: Investigando erro "api is not defined"');
console.log('==============================================');

// Verificar se a API está disponível globalmente
console.log('1. Verificando se api está disponível globalmente:');
console.log('window.api:', window.api);
console.log('typeof window.api:', typeof window.api);

// Verificar se há algum erro de importação
console.log('\n2. Verificando módulos importados:');
console.log('import.meta:', import.meta);
console.log('import.meta.env:', import.meta.env);
console.log('import.meta.env.VITE_API_URL:', import.meta.env.VITE_API_URL);

// Verificar se há algum erro de fetch
console.log('\n3. Verificando se fetch está disponível:');
console.log('typeof fetch:', typeof fetch);

// Verificar se há algum erro de localStorage
console.log('\n4. Verificando localStorage:');
console.log('typeof localStorage:', typeof localStorage);
console.log('auth_token:', localStorage.getItem('auth_token'));

// Verificar se há algum erro de console
console.log('\n5. Verificando console:');
console.log('typeof console:', typeof console);
console.log('console.log funcionando:', console.log('teste'));

// Verificar se há algum erro de JSON
console.log('\n6. Verificando JSON:');
console.log('typeof JSON:', typeof JSON);
console.log('JSON.stringify funcionando:', JSON.stringify({test: 'value'}));

// Verificar se há algum erro de Promise
console.log('\n7. Verificando Promise:');
console.log('typeof Promise:', typeof Promise);

// Verificar se há algum erro de async/await
console.log('\n8. Verificando async/await:');
try {
  const testAsync = async () => 'test';
  console.log('async/await funcionando:', await testAsync());
} catch (error) {
  console.log('Erro com async/await:', error);
}

// Verificar se há algum erro de fetch
console.log('\n9. Testando fetch:');
try {
  const testFetch = async () => {
    const response = await fetch('http://localhost:4000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@test.com', password: '123' })
    });
    return response.status;
  };
  testFetch().then(status => {
    console.log('Fetch funcionando, status:', status);
  }).catch(error => {
    console.log('Erro com fetch:', error);
  });
} catch (error) {
  console.log('Erro ao testar fetch:', error);
}

// Verificar se há algum erro de importação de módulos
console.log('\n10. Verificando se há erros de importação:');
console.log('Verifique o console do navegador para erros de importação de módulos');

console.log('\n🎉 Debug concluído!');
console.log('===================');
console.log('Se você viu "api is not defined" em algum lugar, verifique:');
console.log('1. Se o arquivo api.ts está sendo importado corretamente');
console.log('2. Se há algum erro de sintaxe no arquivo api.ts');
console.log('3. Se há algum erro de importação circular');
console.log('4. Se há algum erro de build/compilação');

