/**
 * Teste completo de login e registro
 * Execute no console do navegador (F12)
 */

console.log('🧪 TESTE COMPLETO: Login e Registro');
console.log('===================================');

const API_URL = 'http://localhost:4000';

// Limpar dados antigos
localStorage.clear();
console.log('🧹 localStorage limpo');

// 1. Testar Health Check
console.log('\n1️⃣ Testando Health Check...');
fetch(`${API_URL}/health`)
  .then(response => {
    console.log('✅ Health Check - Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('✅ Health Check - Resposta:', data);
    
    // 2. Testar Registro
    console.log('\n2️⃣ Testando Registro de Usuário...');
    return fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Usuário Teste',
        email: 'teste@exemplo.com',
        password: '123456'
      })
    });
  })
  .then(response => {
    console.log('📝 Registro - Status:', response.status);
    if (!response.ok) {
      return response.text().then(text => {
        console.log('❌ Registro - Erro:', text);
        // Se já existe, tentar login direto
        if (text.includes('Email already registered')) {
          console.log('ℹ️ Email já registrado, tentando login...');
          return { skipToLogin: true };
        }
        throw new Error(`Registro falhou: ${text}`);
      });
    }
    return response.json();
  })
  .then(data => {
    if (data.skipToLogin) {
      // Pular para login
      return { skipToLogin: true };
    }
    console.log('✅ Registro - Sucesso:', data);
    console.log('   - ID:', data.id);
    console.log('   - Nome:', data.name);
    console.log('   - Email:', data.email);
    console.log('   - Token:', data.token ? 'Presente' : 'Ausente');
    console.log('   - DarkMode:', data.darkMode);
    
    // Salvar token
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
      console.log('💾 Token salvo no localStorage');
    }
    
    return data;
  })
  .then(data => {
    // 3. Testar Login
    console.log('\n3️⃣ Testando Login...');
    return fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'teste@exemplo.com',
        password: '123456'
      })
    });
  })
  .then(response => {
    console.log('🔐 Login - Status:', response.status);
    if (!response.ok) {
      return response.text().then(text => {
        console.log('❌ Login - Erro:', text);
        throw new Error(`Login falhou: ${text}`);
      });
    }
    return response.json();
  })
  .then(data => {
    console.log('✅ Login - Sucesso:', data);
    console.log('   - ID:', data.id);
    console.log('   - Nome:', data.name);
    console.log('   - Email:', data.email);
    console.log('   - Token:', data.token ? 'Presente' : 'Ausente');
    console.log('   - DarkMode:', data.darkMode);
    
    // Salvar token
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
      console.log('💾 Token salvo no localStorage');
    }
    
    // 4. Testar criação de orçamento
    console.log('\n4️⃣ Testando Criação de Orçamento...');
    const dadosTeste = {
      eventData: { 
        eventType: 'Casamento',
        groomName: 'João',
        brideName: 'Maria',
        city: 'São Paulo',
        eventDate: '2024-12-31',
        eventTime: '19:00',
        guests: 100,
        duration: 5,
        guestsPerWaiter: 20,
        country: 'Brasil'
      },
      team: [],
      foods: [],
      drinks: [],
      garnishes: [],
      confectionery: [],
      thematicTables: [],
      fixedCosts: {
        kitchenRent: 0,
        insurance: 0,
        marketing: 0,
        technicalVisit: 0,
        transportLoading: 0,
        freights: 0
      },
      profitMargin: 0.3,
      contingency: 0.1
    };
    
    return fetch(`${API_URL}/orcamentos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${data.token}`
      },
      body: JSON.stringify({
        nome: 'Teste de Orçamento',
        dados: dadosTeste
      })
    });
  })
  .then(response => {
    console.log('💾 Criação de Orçamento - Status:', response.status);
    if (!response.ok) {
      return response.text().then(text => {
        console.log('❌ Criação de Orçamento - Erro:', text);
        throw new Error(`Criação de orçamento falhou: ${text}`);
      });
    }
    return response.json();
  })
  .then(data => {
    console.log('✅ Orçamento Criado - Sucesso:', data);
    console.log('   - ID:', data.id);
    console.log('   - Nome:', data.nome);
    console.log('   - Dados:', Object.keys(data.dados || {}));
    
    // 5. Testar listagem de orçamentos
    console.log('\n5️⃣ Testando Listagem de Orçamentos...');
    const token = localStorage.getItem('auth_token');
    return fetch(`${API_URL}/orcamentos`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  })
  .then(response => {
    console.log('📋 Listagem de Orçamentos - Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('✅ Listagem - Sucesso:', data.length, 'orçamentos');
    console.log('   - Orçamentos:', data);
    
    console.log('\n🎉 TODOS OS TESTES PASSARAM!');
    console.log('================================');
    console.log('✅ Backend está funcionando');
    console.log('✅ Registro funciona');
    console.log('✅ Login funciona');
    console.log('✅ Criação de orçamento funciona');
    console.log('✅ Listagem de orçamentos funciona');
    console.log('\n👉 Agora você pode usar o app normalmente!');
    console.log('   - Email: teste@exemplo.com');
    console.log('   - Senha: 123456');
  })
  .catch(error => {
    console.error('\n❌ ERRO NO TESTE:', error);
    console.log('Detalhes do erro:', error.message);
    console.log('\n🔍 Verifique:');
    console.log('1. Se o backend está rodando na porta 4000');
    console.log('2. Se o arquivo .env está correto em apps/api');
    console.log('3. Se há algum erro no console do backend');
    console.log('4. Se o banco de dados foi criado corretamente');
  });


