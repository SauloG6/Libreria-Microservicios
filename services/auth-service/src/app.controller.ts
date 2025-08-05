import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('auth')
export class AppController {
  @Get('health')
  getHealth(): object {
    return {
      status: 'OK',
      service: 'Auth Service',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    };
  }

  @Post('login')
  login(@Body() loginDto: { email: string; password: string }): object {
    // Credenciales de prueba
    const validCredentials = [
      { email: 'admin@libreria.com', password: 'admin123', role: 'ADMIN', name: 'Administrador' },
      { email: 'cliente@libreria.com', password: 'cliente123', role: 'CLIENTE', name: 'Cliente Demo' },
      { email: 'test@test.com', password: '123456', role: 'CLIENTE', name: 'Usuario Test' }
    ];

    const user = validCredentials.find(
      u => u.email === loginDto.email && u.password === loginDto.password
    );

    if (!user) {
      return {
        success: false,
        message: 'Credenciales inválidas',
        statusCode: 401
      };
    }

    return {
      success: true,
      message: 'Login exitoso',
      user: {
        id: Math.floor(Math.random() * 1000),
        email: user.email,
        name: user.name,
        role: user.role
      },
      token: `fake-jwt-token-${Date.now()}`,
      expiresIn: '24h'
    };
  }

  @Post('register')
  register(@Body() registerDto: { email: string; password: string; name: string }): object {
    return {
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id: Math.floor(Math.random() * 1000),
        email: registerDto.email,
        name: registerDto.name,
        role: 'CLIENTE'
      }
    };
  }

  @Get('users')
  getUsers(): object {
    return {
      users: [
        { id: 1, email: 'admin@libreria.com', name: 'Administrador', role: 'ADMIN', active: true },
        { id: 2, email: 'cliente@libreria.com', name: 'Cliente Demo', role: 'CLIENTE', active: true },
        { id: 3, email: 'test@test.com', name: 'Usuario Test', role: 'CLIENTE', active: true }
      ]
    };
  }
}
