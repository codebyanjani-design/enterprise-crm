import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dealRoutes from './routes/deal.routes';
import { errorHandler } from './middlewares/errorHandler';
import { AppError } from './utils/AppError';
import { setupEventHandlers } from './events';

class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeEvents();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private initializeEvents() {
    setupEventHandlers();
    console.log('[App] Event handlers registered');
  }

  private initializeRoutes() {
    this.app.use('/api/v1/deals', dealRoutes);
    
    // Handle unhandled routes
    this.app.all('*', (req: Request, res: Response, next: NextFunction) => {
      next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
    });
  }

  private initializeErrorHandling() {
    this.app.use(errorHandler);
  }
}

export default new App().app;
