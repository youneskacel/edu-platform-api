import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";

@Injectable()
export class RolesAuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const allowedRoles = this.reflector.get<string[]>("roles", context.getClass());
    const request = context.switchToHttp().getRequest();
    const userRole = request.user.role;
    if (allowedRoles.includes(userRole)) return true;
    return false;
  }
}
