import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class TerritoryGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Authentication required');
    }

    const userRoles: string[] = Array.isArray(user.roles)
      ? user.roles
      : user.role
      ? [user.role]
      : [];

    // Global admins bypass territory restrictions
    if (
      userRoles.includes('super_admin') ||
      userRoles.includes('platform_admin') ||
      userRoles.includes('qc_executive')
    ) {
      return true;
    }

    const requestedLocationId =
      request.params?.locationId ||
      request.query?.locationId ||
      request.body?.locationId;

    if (!requestedLocationId) {
      return true;
    }

    const assignedTerritories: string[] = Array.isArray(user.territoryIds)
      ? user.territoryIds
      : [];

    if (!assignedTerritories.includes(requestedLocationId)) {
      throw new ForbiddenException('Access denied outside assigned territory');
    }

    return true;
  }
}
