import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { orcamentosRouter } from './routes/orcamentos';
import { userRouter } from './routes/user';

export function createApp() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Rotas
  app.use('/auth', authRouter);
  app.use('/orcamentos', orcamentosRouter);
  app.use('/user', userRouter);

  // Rota de health check
  app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
  });

  return app;
}