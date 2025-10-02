/**
 * Script de teste para verificar se a API de orçamentos está funcionando
 * Execute no console do navegador
 */

console.log('🧪 TESTE DA API DE ORÇAMENTOS');
console.log('============================');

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
      return { success: true, token: data.token, userId: data.id };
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
        return { success: true, token: data.token, userId: data.id };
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

// Função para testar criação de orçamento
async function testCreateOrcamento(token) {
  try {
    console.log('💾 Testando criação de orçamento...');
    
    const dadosTeste = {
      eventData: { nome: 'Teste', data: '2024-01-01' },
      team: { quantidade: 5 },
      foods: { itens: [] },
      drinks: { itens: [] },
      garnishes: { itens: [] },
      confectionery: { itens: [] },
      thematicTables: { itens: [] },
      fixedCosts: { valor: 1000 },
      profitMargin: 20,
      contingency: 10
    };
    
    const response = await fetch('http://localhost:4000/orcamentos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        nome: 'Teste de Orçamento',
        dados: dadosTeste
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Orçamento criado com sucesso!', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      console.log('❌ Erro ao criar orçamento:', response.status, errorText);
      return { success: false, error: errorText };
    }
  } catch (error) {
    console.log('❌ Erro na requisição:', error.message);
    return { success: false, error: error.message };
  }
}

// Função para testar listagem de orçamentos
async function testGetOrcamentos(token) {
  try {
    console.log('📋 Testando listagem de orçamentos...');
    
    const response = await fetch('http://localhost:4000/orcamentos', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Orçamentos listados com sucesso!', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      console.log('❌ Erro ao listar orçamentos:', response.status, errorText);
      return { success: false, error: errorText };
    }
  } catch (error) {
    console.log('❌ Erro na requisição:', error.message);
    return { success: false, error: error.message };
  }
}

// Executar teste completo
async function runTest() {
  console.log('1. Testando autenticação...');
  const authResult = await testAuth();
  
  if (!authResult.success) {
    console.log('❌ Falha na autenticação, não é possível testar orçamentos');
    return;
  }
  
  console.log('\n2. Testando criação de orçamento...');
  const createResult = await testCreateOrcamento(authResult.token);
  
  console.log('\n3. Testando listagem de orçamentos...');
  const listResult = await testGetOrcamentos(authResult.token);
  
  console.log('\n🎉 Teste concluído!');
  console.log('===================');
  console.log('Resultados:');
  console.log('• Autenticação:', authResult.success ? '✅' : '❌');
  console.log('• Criação de orçamento:', createResult.success ? '✅' : '❌');
  console.log('• Listagem de orçamentos:', listResult.success ? '✅' : '❌');
  
  if (!createResult.success) {
    console.log('\n🔍 Detalhes do erro na criação:');
    console.log(createResult.error);
  }
  
  if (!listResult.success) {
    console.log('\n🔍 Detalhes do erro na listagem:');
    console.log(listResult.error);
  }
}

// Executar teste
runTest();

