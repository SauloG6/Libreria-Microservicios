import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Configuración básica
  app.enableCors();
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3010;
  await app.listen(port);
  
  console.log(`🔐 Auth Service ejecutándose en http://localhost:${port}`);
}

bootstrap();
