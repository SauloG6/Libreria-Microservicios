import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return '✅ Invoice Service está funcionando correctamente!';
  }

  @Get('health')
  getHealth(): object {
    return {
      status: 'OK',
      service: 'Invoice Service',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  }

  @Get('invoices')
  getInvoices(): object {
    return {
      invoices: [
        { id: 1, clientName: 'Cliente Test', amount: 299.99, status: 'paid', date: '2024-01-15' },
        { id: 2, clientName: 'Librería Demo', amount: 150.50, status: 'pending', date: '2024-01-16' }
      ]
    };
  }
}
