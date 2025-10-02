const fetch = require('node-fetch');

async function testPreset() {
  try {
    const response = await fetch('http://localhost:4000/presets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0NzgwYjcxMS05OGRjLTRlZDctYWRiZS00YWIwMGJlMzM0ODAiLCJpYXQiOjE3NTg1NzExNTksImV4cCI6MTc1OTE3NTk1OX0.AaSWq95xiI_ZsHTOLYFz8m9Tlvfe90WFeasBcPRSBlg'
      },
      body: JSON.stringify({
        name: 'Teste Marcos',
        data: { test: true }
      })
    });
    
    const result = await response.text();
    console.log('Status:', response.status);
    console.log('Response:', result);
  } catch (error) {
    console.error('Erro:', error.message);
  }
}

testPreset();



