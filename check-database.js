// Script para verificar o banco de dados
// Execute no console do navegador após fazer login

console.log('🔍 VERIFICANDO BANCO DE DADOS');
console.log('=============================');

// 1. Verificar token
const token = localStorage.getItem('auth_token');
console.log('1. Token encontrado:', token ? '✅' : '❌');

if (token) {
  // 2. Fazer requisição para verificar configurações
  fetch('http://localhost:4000/user/config', {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })
  .then(response => response.json())
  .then(data => {
    console.log('2. Configurações do servidor:', data);
    console.log('   • darkMode:', data.darkMode);
  })
  .catch(error => {
    console.error('❌ Erro ao buscar configurações:', error);
  });

  // 3. Testar salvamento
  console.log('3. Testando salvamento...');
  fetch('http://localhost:4000/user/config', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ darkMode: true })
  })
  .then(response => response.json())
  .then(data => {
    console.log('4. Resultado do salvamento:', data);
    console.log('   • darkMode salvo:', data.darkMode);
  })
  .catch(error => {
    console.error('❌ Erro ao salvar:', error);
  });
} else {
  console.log('❌ Sem token, faça login primeiro');
}

