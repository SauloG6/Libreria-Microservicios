import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors();
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT || 3040;
  await app.listen(port);
  
  console.log(`💬 Chat Service ejecutándose en http://localhost:${port}`);
}

bootstrap();
