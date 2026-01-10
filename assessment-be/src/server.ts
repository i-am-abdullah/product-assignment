import dotenv from 'dotenv';
import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/database';
import { ENV, validateEnv } from './config/env.config';

dotenv.config();
validateEnv();

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    const app = createApp();

    const server = app.listen(ENV.PORT, () => {
      console.log(`🚀 Server is running on port ${ENV.PORT}`);
      console.log(`📝 Environment: ${ENV.NODE_ENV}`);
      console.log(`🔗 API URL: http://localhost:${ENV.PORT}/api`);
    });

    const gracefulShutdown = async (signal: string) => {
      console.log(`\n${signal} received. Starting graceful shutdown...`);

      server.close(async () => {
        console.log('HTTP server closed');

        await disconnectDatabase();

        console.log('Graceful shutdown completed');
        process.exit(0);
      });

      setTimeout(() => {
        console.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      gracefulShutdown('uncaughtException');
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
      gracefulShutdown('unhandledRejection');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

