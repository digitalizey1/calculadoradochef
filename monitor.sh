#!/bin/bash

echo "📊 Monitoramento da Calculadora do Chef"
echo "======================================"

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "\n${YELLOW}🔄 Status dos Processos PM2:${NC}"
pm2 status

echo -e "\n${YELLOW}🌐 Status do Nginx:${NC}"
sudo systemctl status nginx --no-pager

echo -e "\n${YELLOW}🗄️ Status do PostgreSQL:${NC}"
sudo systemctl status postgresql --no-pager

echo -e "\n${YELLOW}💾 Uso de Disco:${NC}"
df -h

echo -e "\n${YELLOW}🧠 Uso de Memória:${NC}"
free -h

echo -e "\n${YELLOW}📈 Logs Recentes da API:${NC}"
pm2 logs calculadora-api --lines 10

echo -e "\n${YELLOW}🔗 Teste de Conectividade:${NC}"
curl -s http://localhost:4000/health || echo -e "${RED}❌ API não está respondendo${NC}"

