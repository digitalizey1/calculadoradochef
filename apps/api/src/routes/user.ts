import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const router = Router();

// Middleware de autenticação
const authenticate = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Token não fornecido' });
  }
  
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Token inválido' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    req.userId = decoded.sub;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// Aplicar autenticação em todas as rotas
router.use(authenticate);

// GET /user/config - Obter configurações do usuário
router.get('/config', async (req: any, res) => {
  try {
    console.log('🔍 API: Buscando configurações para userId:', req.userId);
    
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { darkMode: true }
    });
    
    if (!user) {
      console.log('❌ API: Usuário não encontrado');
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }
    
    console.log('✅ API: Configurações encontradas - darkMode:', user.darkMode);
    res.json({ darkMode: user.darkMode });
  } catch (error) {
    console.error('❌ API: Erro ao buscar configurações:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// PUT /user/config - Atualizar configurações do usuário
router.put('/config', async (req: any, res) => {
  try {
    const { darkMode } = req.body;
    console.log('🔍 API: Atualizando configurações para userId:', req.userId);
    console.log('🔍 API: darkMode recebido:', darkMode, 'tipo:', typeof darkMode);
    console.log('🔍 API: darkMode convertido:', Boolean(darkMode));
    
    const user = await prisma.user.update({
      where: { id: req.userId },
      data: { darkMode: Boolean(darkMode) },
      select: { darkMode: true }
    });
    
    console.log('✅ API: Configurações atualizadas - darkMode:', user.darkMode);
    console.log('✅ API: Enviando resposta:', { darkMode: user.darkMode });
    
    res.json({ darkMode: user.darkMode });
  } catch (error) {
    console.error('❌ API: Erro ao atualizar configurações:', error);
    console.error('❌ API: Detalhes do erro:', error.message);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

export { router as userRouter };


