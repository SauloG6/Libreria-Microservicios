import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return '✅ Chat Service está funcionando correctamente!';
  }

  @Get('health')
  getHealth(): object {
    return {
      status: 'OK',
      service: 'Chat Service',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  }

  @Get('messages')
  getMessages(): object {
    return {
      messages: [
        { id: 1, user: 'Usuario Test', message: 'Hola desde Chat Service!', timestamp: new Date() },
        { id: 2, user: 'Sistema', message: 'Chat Service funcionando correctamente', timestamp: new Date() }
      ]
    };
  }
}
