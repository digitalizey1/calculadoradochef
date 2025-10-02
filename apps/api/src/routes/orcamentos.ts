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

// GET /orcamentos - Listar orçamentos do usuário
router.get('/', async (req: any, res) => {
  try {
    const orcamentos = await prisma.orcamento.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' }
    });
    
    // Parsear os dados JSON
    const orcamentosComDados = orcamentos.map(orcamento => ({
      ...orcamento,
      dados: JSON.parse(orcamento.dados || '{}')
    }));
    
    res.json(orcamentosComDados);
  } catch (error) {
    console.error('Erro ao buscar orçamentos:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// POST /orcamentos - Criar novo orçamento
router.post('/', async (req: any, res) => {
  try {
    // DEBUG ESPECÍFICO PARA ORÇAMENTOS
    console.log('📦 POST /orcamentos - Headers:', {
      contentType: req.headers['content-type'],
      contentLength: req.headers['content-length'],
      authorization: req.headers['authorization'] ? 'presente' : 'ausente'
    });
    console.log('📦 POST /orcamentos - Body:', {
      bodyType: typeof req.body,
      bodyKeys: Object.keys(req.body || {}),
      bodyIsEmpty: Object.keys(req.body || {}).length === 0,
      nomePresente: !!req.body?.nome,
      dadosPresente: !!req.body?.dados
    });
    
    const { nome, dados } = req.body;
    
    // Usar nome fornecido se válido, senão gerar automático
    let nomeFinal = (nome && typeof nome === 'string' && nome.trim() !== '')
      ? nome.trim()
      : `Orçamento ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    
    const orcamento = await prisma.orcamento.create({
      data: {
        userId: req.userId,
        nome: nomeFinal,
        dados: JSON.stringify(dados || {})
      }
    });
    
    // Retornar com dados parseados
    const orcamentoComDados = {
      ...orcamento,
      dados: JSON.parse(orcamento.dados || '{}')
    };
    
    res.status(201).json(orcamentoComDados);
  } catch (error) {
    console.error('Erro ao criar orçamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// PUT /orcamentos/:id - Atualizar orçamento
router.put('/:id', async (req: any, res) => {
  try {
    const { id } = req.params;
    const { nome, dados } = req.body;
    
    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
      return res.status(400).json({ error: 'Nome do orçamento é obrigatório' });
    }
    
    const orcamento = await prisma.orcamento.update({
      where: { id },
      data: { 
        nome: nome.trim(),
        dados: dados ? JSON.stringify(dados) : undefined
      }
    });
    
    res.json(orcamento);
  } catch (error) {
    console.error('Erro ao atualizar orçamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// DELETE /orcamentos/:id - Deletar orçamento
router.delete('/:id', async (req: any, res) => {
  try {
    const { id } = req.params;
    
    await prisma.orcamento.delete({
      where: { id }
    });
    
    res.json({ success: true });
  } catch (error) {
    console.error('Erro ao deletar orçamento:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

export { router as orcamentosRouter };
