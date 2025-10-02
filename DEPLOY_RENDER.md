# 🚀 Guia de Deploy no Render

## 📝 Passo a Passo

### 1️⃣ Preparar o Código

✅ Arquivos já criados:
- `.gitignore`
- `apps/api/render.yaml`
- `README.md`

### 2️⃣ Criar Repositório no GitHub

```bash
# Inicializar git (se ainda não estiver)
git init

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Initial commit - Sistema de Orçamentos"

# Criar repositório no GitHub e conectar
# (Você precisará criar o repositório em github.com primeiro)
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

### 3️⃣ Deploy do BACKEND no Render

1. Acesse [render.com](https://render.com) e faça login
2. Clique em **"New +"** → **"Web Service"**
3. Conecte seu repositório do GitHub
4. Configure:
   - **Name**: `orcamentos-api` (ou qualquer nome)
   - **Region**: Oregon (Free)
   - **Branch**: `main`
   - **Root Directory**: `apps/api`
   - **Environment**: `Node`
   - **Build Command**: 
     ```
     npm install && npx prisma generate && npm run build
     ```
   - **Start Command**: 
     ```
     npm start
     ```

5. **Environment Variables** (Clique em "Advanced"):
   - `DATABASE_URL`: 
     - Para SQLite: `file:./prod.db`
     - Para PostgreSQL (recomendado): Crie um banco PostgreSQL no Render e use a URL
   - `JWT_SECRET`: Clique em "Generate" para criar uma chave aleatória
   - `NODE_ENV`: `production`

6. Clique em **"Create Web Service"**

7. **IMPORTANTE**: Copie a URL do backend (ex: `https://orcamentos-api.onrender.com`)

### 4️⃣ Deploy do FRONTEND no Render

1. No Render, clique em **"New +"** → **"Static Site"**
2. Conecte o MESMO repositório
3. Configure:
   - **Name**: `orcamentos-web` (ou qualquer nome)
   - **Branch**: `main`
   - **Root Directory**: `apps/web`
   - **Build Command**: 
     ```
     npm install && npm run build
     ```
   - **Publish Directory**: `dist`

4. **Environment Variables**:
   - `VITE_API_URL`: Cole a URL do backend (ex: `https://orcamentos-api.onrender.com`)

5. Clique em **"Create Static Site"**

### 5️⃣ Configurar PostgreSQL (Recomendado)

O SQLite não é ideal para produção no Render. Use PostgreSQL:

1. No Render, clique em **"New +"** → **"PostgreSQL"**
2. Configure:
   - **Name**: `orcamentos-db`
   - **Region**: Oregon
   - **Plan**: Free

3. Copie a **Internal Database URL**

4. Volte para o **Backend (Web Service)**:
   - Vá em "Environment"
   - Atualize `DATABASE_URL` com a URL do PostgreSQL

5. O Render vai redeployar automaticamente

### 6️⃣ Atualizar Schema do Prisma para PostgreSQL (Opcional)

Se usar PostgreSQL, edite `apps/api/prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // Mude de "sqlite" para "postgresql"
  url      = env("DATABASE_URL")
}
```

E faça commit:
```bash
git add apps/api/prisma/schema.prisma
git commit -m "Update to PostgreSQL"
git push
```

### 7️⃣ Verificar Deploy

- **Backend**: Acesse `https://seu-backend.onrender.com/health` - deve retornar `{"status":"OK"}`
- **Frontend**: Acesse `https://seu-frontend.onrender.com` - deve abrir o app

---

## 🔧 Troubleshooting

### Backend não inicia
- Verifique os logs no painel do Render
- Confirme que `DATABASE_URL` e `JWT_SECRET` estão configurados

### Frontend não conecta ao backend
- Verifique se `VITE_API_URL` está correto (com https://)
- Configure CORS no backend se necessário

### Banco de dados vazio
- O Prisma vai criar as tabelas automaticamente no primeiro deploy

---

## 📱 URLs Finais

Após o deploy:
- **Frontend**: `https://seu-app.onrender.com`
- **Backend**: `https://seu-api.onrender.com`
- **Banco**: Gerenciado pelo Render

---

## ⚠️ Limitações do Plano Free

- Backend "dorme" após 15 minutos de inatividade
- Primeira requisição após "dormir" pode demorar ~30 segundos
- 750 horas/mês gratuitas (suficiente para 1 serviço 24/7)

---

## 🎉 Pronto!

Seu app está online e acessível de qualquer lugar! 🚀


