import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../users/entities/user.entity';

export const ROLES_KEY = 'roles';

/**
 * Decorator para definir qué roles pueden acceder a un endpoint
 * @param roles - Array de roles permitidos
 * 
 * @example
 * @Roles(UserRole.ADMIN) // Solo administradores
 * @Roles(UserRole.ADMIN, UserRole.CLIENTE) // Admin y clientes
 */
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
