# Librería Microservicios

Sistema de gestión de librería basado en arquitectura de microservicios con roles ADMIN y CLIENTE.

## 🏗️ Arquitectura

```
├── frontend/                    # Next.js frontend con rutas por rol
├── services/                   # Microservicios NestJS
│   ├── auth-service/          # Autenticación y autorización por roles
│   ├── product-service/       # CRUD de productos/libros
│   ├── invoice-service/       # Sistema de facturación
│   └── chat-service/          # Chat en tiempo real Admin ↔ Cliente
├── infrastructure/            # Docker, monitoring, CI/CD
└── .github/workflows/         # GitHub Actions
```

## 👥 Roles y Permisos

### 🔐 ADMINISTRADOR
- ✅ CRUD completo de productos/libros
- ✅ Ver y responder mensajes de chat con clientes
- ✅ Consultar y gestionar facturas de todos los clientes
- ✅ Acceso a métricas y paneles de monitoreo

### 👤 CLIENTE
- ✅ Ver catálogo de productos/libros
- ✅ Comprar y generar facturas
- ✅ Ver solo sus propias facturas
- ✅ Chat en tiempo real con administrador

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+
- Docker y Docker Compose
- SQL Server

### Instalación y Ejecución

1. **Clonar repositorio**:
```bash
git clone https://github.com/SauloG6/Libreria-Microservicios.git
cd Libreria-Microservicios
```

2. **Configurar variables de entorno**:
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

3. **Levantar todos los servicios**:
```bash
docker-compose up -d
```

4. **Acceder a la aplicación**:
- **Frontend**: http://localhost:3000
- **Swagger Auth**: http://localhost:3010/api/docs
- **Swagger Products**: http://localhost:3020/api/docs
- **Swagger Invoices**: http://localhost:3030/api/docs
- **Swagger Chat**: http://localhost:3040/api/docs
- **Grafana**: http://localhost:3002 (admin/admin123)
- **Prometheus**: http://localhost:9090

## 📋 Microservicios

### 🔑 Auth Service (Puerto 3010)
- Registro y login con roles ADMIN/CLIENTE
- JWT con refresh tokens
- OAuth 2.0 / OpenID Connect
- Reset de contraseñas
- Guards y middleware para autorización por rol

### 📚 Product Service (Puerto 3020)
- CRUD de productos (solo ADMIN)
- Consulta de catálogo (todos los usuarios)
- Gestión de inventario
- Base de datos propia

### 🧾 Invoice Service (Puerto 3030)
- Creación de facturas (CLIENTE)
- Gestión de facturas (ADMIN)
- Consulta de facturas propias (CLIENTE)
- Base de datos propia

### 💬 Chat Service (Puerto 3040)
- Chat en tiempo real Cliente ↔ Admin
- WebSocket con socket.io
- Persistencia de mensajes
- Notificaciones en tiempo real

## 🎨 Frontend Next.js

### Rutas por Rol
- `/auth/login` - Página de login
- `/auth/register` - Registro de usuarios
- `/auth/reset-password` - Reset de contraseña

#### Cliente
- `/cliente/dashboard` - Dashboard del cliente
- `/cliente/productos` - Catálogo de productos
- `/cliente/carrito` - Carrito de compras
- `/cliente/facturas` - Mis facturas
- `/cliente/chat` - Chat con admin

#### Administrador
- `/admin/dashboard` - Dashboard del admin
- `/admin/productos` - Gestión de productos (CRUD)
- `/admin/facturas` - Todas las facturas
- `/admin/chat` - Chat con clientes
- `/admin/metricas` - Métricas y monitoreo

## 🛠️ Tecnologías

### Backend
- **NestJS** - Framework principal
- **TypeScript** - Lenguaje
- **TypeORM** - ORM para SQL Server
- **JWT** - Autenticación
- **Socket.io** - WebSockets
- **Passport.js** - Estrategias de auth

### Frontend
- **Next.js 14** - Framework React
- **TypeScript** - Lenguaje
- **Tailwind CSS** - Styling
- **Socket.io Client** - WebSockets
- **Zustand** - State management
- **React Hook Form** - Formularios

### Base de Datos
- **SQL Server** - Base de datos principal
- **Redis** - Cache y sessions
- **Database per Service** - Cada microservicio su BD

### DevOps
- **Docker & Docker Compose** - Containerización
- **GitHub Actions** - CI/CD
- **Prometheus & Grafana** - Monitoreo
- **ELK Stack** - Logs centralizados

## 📊 Monitoreo

- **Métricas**: Prometheus + Grafana
- **Logs**: ELK Stack
- **Health Checks**: `/health` en cada servicio
- **APM**: Jaeger para tracing distribuido

## 🔒 Seguridad

- JWT con refresh tokens
- Validación de datos (class-validator)
- Rate limiting por IP
- CORS configurado
- Headers de seguridad (Helmet)
- Encriptación BCrypt
- Guards por rol en cada endpoint

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev                    # Todos los servicios en desarrollo
npm run dev:frontend          # Solo frontend
npm run dev:auth              # Solo auth service
npm run dev:products          # Solo product service
npm run dev:invoices          # Solo invoice service
npm run dev:chat              # Solo chat service

# Producción
npm run build                 # Build todos los servicios
npm run start                 # Start en producción

# Docker
npm run docker:build         # Build imágenes
npm run docker:up            # Levantar containers
npm run docker:down          # Detener containers

# Testing
npm run test                 # Tests de todos los servicios
npm run lint                 # Linting
```

## 🗄️ Base de Datos

Cada microservicio tiene su propia base de datos:
- `LibreriaAuth` - Usuarios y autenticación
- `LibreriaProducts` - Productos y catálogo
- `LibreriaInvoices` - Facturas y ventas
- `LibreriaChat` - Mensajes y conversaciones

## 🌐 API Endpoints

### Auth Service
- `POST /auth/register` - Registro
- `POST /auth/login` - Login
- `POST /auth/refresh` - Refresh token
- `POST /auth/logout` - Logout
- `POST /auth/reset-password` - Reset password

### Product Service
- `GET /products` - Listar productos (todos)
- `POST /products` - Crear producto (ADMIN)
- `PUT /products/:id` - Actualizar producto (ADMIN)
- `DELETE /products/:id` - Eliminar producto (ADMIN)

### Invoice Service
- `GET /invoices` - Listar facturas (ADMIN: todas, CLIENTE: propias)
- `POST /invoices` - Crear factura (CLIENTE)
- `GET /invoices/:id` - Ver factura específica

### Chat Service
- WebSocket connection: `/chat`
- `GET /chat/messages` - Historial de mensajes
- Real-time events: `message`, `typing`, `user_connected`

## 📁 Estructura de Proyecto

```
Libreria-Microservicios/
├── services/
│   ├── auth-service/
│   │   ├── src/
│   │   │   ├── auth/           # Login, register, JWT
│   │   │   ├── users/          # Gestión de usuarios
│   │   │   ├── guards/         # Guards por rol
│   │   │   └── decorators/     # Decoradores custom
│   │   ├── Dockerfile
│   │   └── package.json
│   ├── product-service/
│   │   ├── src/
│   │   │   ├── products/       # CRUD productos
│   │   │   └── categories/     # Categorías
│   │   └── ...
│   ├── invoice-service/
│   │   ├── src/
│   │   │   ├── invoices/       # Gestión facturas
│   │   │   └── orders/         # Órdenes de compra
│   │   └── ...
│   └── chat-service/
│       ├── src/
│       │   ├── chat/           # WebSocket handlers
│       │   └── messages/       # Persistencia mensajes
│       └── ...
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── auth/           # Páginas de autenticación
│   │   │   ├── admin/          # Páginas del admin
│   │   │   └── cliente/        # Páginas del cliente
│   │   ├── components/
│   │   │   ├── ui/             # Componentes base
│   │   │   ├── admin/          # Componentes admin
│   │   │   └── cliente/        # Componentes cliente
│   │   ├── hooks/              # Custom hooks
│   │   ├── services/           # API calls
│   │   └── store/              # State management
│   ├── Dockerfile
│   └── package.json
├── infrastructure/
│   ├── docker/                 # Dockerfiles compartidos
│   ├── monitoring/             # Prometheus/Grafana config
│   ├── sql/                    # Scripts de base de datos
│   └── k8s/                    # Kubernetes manifests
├── .github/workflows/          # GitHub Actions
├── docker-compose.yml          # Desarrollo local
└── docker-compose.prod.yml     # Producción
```

## 📄 Licencia

MIT License