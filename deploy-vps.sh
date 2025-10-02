#!/bin/bash

echo "🚀 Deploy da Calculadora do Chef no VPS..."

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

# Parar processos existentes
echo -e "${YELLOW}⏹️ Parando processos existentes...${NC}"
pm2 stop calculadora-api 2>/dev/null || true
pm2 stop calculadora-web 2>/dev/null || true

# 1. Deploy do Backend
echo -e "${YELLOW}📦 Deploy do Backend...${NC}"
cd apps/api

# Instalar dependências
npm install --production
check_success "Instalação de dependências do backend"

# Gerar cliente Prisma
npx prisma generate
check_success "Geração do cliente Prisma"

# Executar migrações
npx prisma migrate deploy
check_success "Migrações do banco de dados"

# Build da aplicação
npm run build
check_success "Build do backend"

# Iniciar com PM2
pm2 start dist/server.js --name "calculadora-api" --env production
check_success "Inicialização do backend com PM2"

# 2. Deploy do Frontend
echo -e "${YELLOW}📦 Deploy do Frontend...${NC}"
cd ../web

# Instalar dependências
npm install
check_success "Instalação de dependências do frontend"

# Build da aplicação
npm run build
check_success "Build do frontend"

# Copiar arquivos para diretório do Nginx
sudo cp -r dist/* /var/www/html/
check_success "Cópia dos arquivos para Nginx"

# 3. Configurar Nginx
echo -e "${YELLOW}🌐 Configurando Nginx...${NC}"
sudo tee /etc/nginx/sites-available/calculadora-chef > /dev/null <<EOF
server {
    listen 80;
    server_name _;
    root /var/www/html;
    index index.html;

    # Frontend
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # API
    location /api {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Cache para assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Ativar site
sudo ln -sf /etc/nginx/sites-available/calculadora-chef /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Testar configuração do Nginx
sudo nginx -t
check_success "Teste da configuração do Nginx"

# Reiniciar Nginx
sudo systemctl restart nginx
check_success "Reinicialização do Nginx"

# Salvar configuração do PM2
pm2 save
pm2 startup

echo -e "${GREEN}🎉 Deploy concluído com sucesso!${NC}"
echo -e "${BLUE}📝 Informações importantes:${NC}"
echo "• Frontend: http://seu-ip"
echo "• API: http://seu-ip/api"
echo "• Status PM2: pm2 status"
echo "• Logs API: pm2 logs calculadora-api"
echo "• Logs Nginx: sudo tail -f /var/log/nginx/error.log"

