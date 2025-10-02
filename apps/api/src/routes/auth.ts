import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
export const authRouter = Router();

authRouter.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log('🔍 API: Registro - dados recebidos:', { name, email, password: '***' });
    
    if (!name || !email || !password) {
      console.log('❌ API: Campos obrigatórios faltando');
      return res.status(400).json({ error: 'Missing fields' });
    }
    
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      console.log('❌ API: Email já registrado');
      return res.status(409).json({ error: 'Email already registered' });
    }
    
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ 
      data: { 
        name, 
        email, 
        password: hash,
        darkMode: true // Garantir que usuários novos tenham tema escuro
      } 
    });
    
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET as string, { expiresIn: '7d' });
    console.log('✅ API: Usuário criado com sucesso:', { id: user.id, email: user.email, darkMode: user.darkMode });
    
    res.json({ 
      id: user.id, 
      name: user.name, 
      email: user.email, 
      token,
      darkMode: user.darkMode
    });
  } catch (error) {
    console.error('❌ API: Erro no registro:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔍 API: Login - tentativa para email:', email);
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      console.log('❌ API: Usuário não encontrado');
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      console.log('❌ API: Senha incorreta');
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET as string, { expiresIn: '7d' });
    console.log('✅ API: Login bem-sucedido:', { id: user.id, email: user.email, darkMode: user.darkMode });
    
    res.json({ 
      token,
      id: user.id,
      name: user.name,
      email: user.email,
      darkMode: user.darkMode
    });
  } catch (error) {
    console.error('❌ API: Erro no login:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});




