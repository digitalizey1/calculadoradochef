#!/bin/bash

echo "🚀 Configurando VPS para Calculadora do Chef..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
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

# Atualizar sistema
echo -e "${YELLOW}📦 Atualizando sistema...${NC}"
sudo apt update && sudo apt upgrade -y
check_success "Atualização do sistema"

# Instalar Node.js 18
echo -e "${YELLOW}📦 Instalando Node.js 18...${NC}"
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
check_success "Instalação do Node.js"

# Instalar PostgreSQL
echo -e "${YELLOW}🗄️ Instalando PostgreSQL...${NC}"
sudo apt install postgresql postgresql-contrib -y
check_success "Instalação do PostgreSQL"

# Instalar Nginx
echo -e "${YELLOW}🌐 Instalando Nginx...${NC}"
sudo apt install nginx -y
check_success "Instalação do Nginx"

# Instalar PM2 globalmente
echo -e "${YELLOW}⚙️ Instalando PM2...${NC}"
sudo npm install -g pm2
check_success "Instalação do PM2"

# Instalar Git
echo -e "${YELLOW}📥 Instalando Git...${NC}"
sudo apt install git -y
check_success "Instalação do Git"

# Configurar PostgreSQL
echo -e "${YELLOW}🗄️ Configurando PostgreSQL...${NC}"
sudo -u postgres psql -c "CREATE DATABASE calculadora_chef;"
sudo -u postgres psql -c "CREATE USER calculadora_user WITH PASSWORD 'senha_super_segura';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE calculadora_chef TO calculadora_user;"
check_success "Configuração do PostgreSQL"

# Configurar firewall
echo -e "${YELLOW}🔥 Configurando firewall...${NC}"
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw allow 4000
sudo ufw --force enable
check_success "Configuração do firewall"

echo -e "${GREEN}🎉 VPS configurado com sucesso!${NC}"
echo -e "${BLUE}📝 Próximos passos:${NC}"
echo "1. Clone seu repositório: git clone <seu-repo>"
echo "2. Configure as variáveis de ambiente"
echo "3. Execute o script de deploy: ./deploy-vps.sh"

