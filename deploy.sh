#!/bin/bash

echo "🚀 Iniciando deploy para produção..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para verificar se comando foi executado com sucesso
check_success() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ Erro em: $1${NC}"
        exit 1
    fi
}

# 1. Build do Backend
echo -e "${YELLOW}📦 Building backend...${NC}"
cd apps/api
npm install
check_success "Instalação de dependências do backend"

npm run build
check_success "Build do backend"

# 2. Build do Frontend
echo -e "${YELLOW}📦 Building frontend...${NC}"
cd ../web
npm install
check_success "Instalação de dependências do frontend"

npm run build
check_success "Build do frontend"

# 3. Gerar cliente Prisma
echo -e "${YELLOW}🗄️ Gerando cliente Prisma...${NC}"
cd ../api
npm run prisma:generate
check_success "Geração do cliente Prisma"

echo -e "${GREEN}🎉 Deploy concluído com sucesso!${NC}"
echo -e "${YELLOW}📝 Próximos passos:${NC}"
echo "1. Configure as variáveis de ambiente"
echo "2. Execute as migrações do banco: npx prisma migrate deploy"
echo "3. Inicie o servidor: npm start"

