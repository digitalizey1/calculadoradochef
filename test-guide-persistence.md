# 🧪 Guia de Teste - Persistência do Tema

## Problema Identificado
- ✅ Tela de login: tema escuro funciona
- ❌ Após login: tema fica claro
- ❌ Mudança de tema: não persiste entre logins

## Correções Aplicadas

### 1. **API com Logs Detalhados**
- ✅ Logs na busca de configurações
- ✅ Logs no salvamento de configurações
- ✅ Tratamento de erros melhorado

### 2. **Hook useTheme Melhorado**
- ✅ Aplicação mais agressiva do tema
- ✅ Timeout para reaplicar tema se necessário
- ✅ Logs detalhados para debug

### 3. **Banco de Dados Resetado**
- ✅ Schema atualizado com darkMode default true
- ✅ Banco limpo e sincronizado

## Como Testar

### **Passo 1: Limpeza Completa**
```javascript
// No console do navegador:
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### **Passo 2: Teste de API**
```javascript
// Copie e execute o conteúdo de test-theme-persistence.js
// Isso vai testar se a API está funcionando
```

### **Passo 3: Teste Manual**
1. **Faça login** - deve iniciar escuro
2. **Mude para claro** - deve alternar
3. **Faça logout**
4. **Faça login novamente** - deve manter claro
5. **Mude para escuro** - deve alternar
6. **Faça logout**
7. **Faça login novamente** - deve manter escuro

### **Passo 4: Verificar Logs**
No console, você deve ver:
```
🌙 Main: Aplicando tema escuro globalmente
🌙 Login: Garantindo tema escuro
🌙 Hook: Inicializando tema escuro
🌙 Hook: Aplicando tema no DOM: escuro
🌙 Hook: Carregando tema do servidor...
🔍 API: Buscando configurações para userId: [ID]
✅ API: Configurações encontradas - darkMode: true
🌙 Hook: Tema aplicado do servidor: true
```

## Verificações Importantes

### **1. Console do Navegador**
- Verificar se não há erros de rede
- Verificar se as chamadas para `/user/config` estão funcionando
- Verificar se as respostas estão corretas

### **2. Network Tab**
- Verificar se as requisições GET e PUT estão sendo feitas
- Verificar se as respostas têm o formato correto
- Verificar se não há erros 401/500

### **3. Estado do DOM**
```javascript
// No console:
console.log('HTML dark:', document.documentElement.classList.contains('dark'));
console.log('localStorage:', localStorage.getItem('darkMode'));
console.log('Token:', localStorage.getItem('auth_token'));
```

## Se Ainda Não Funcionar

### **1. Verificar Backend**
- Certifique-se de que o backend está rodando
- Verifique os logs do backend no terminal

### **2. Verificar Token**
- O token deve estar presente no localStorage
- O token deve ser válido

### **3. Verificar Banco**
- Execute o script de teste da API
- Verifique se as operações estão funcionando

## Resultado Esperado

✅ **Login**: Sempre inicia escuro  
✅ **Mudança**: Alterna corretamente  
✅ **Persistência**: Mantém entre logins  
✅ **API**: Salva e carrega do banco  
✅ **Logs**: Mostram o fluxo completo  

**Execute os testes e me diga o que acontece!** 🔍

