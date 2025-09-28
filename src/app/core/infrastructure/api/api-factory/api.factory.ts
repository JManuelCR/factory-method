import { UsersService } from "../../../users/users.service";
import { AdminApiService } from "../admin-api/admin-api.service";
import { ClientApiService } from "../client-api/client-api.service";
import { SupportApiService } from "../support-api/support-api.service";

export function apiFactory(userService: UsersService) {
    const role = userService.getUserRole();
    switch (role) {
        case 'admin':
            return new AdminApiService();
        case 'support':
            return new SupportApiService();
        default:
            return new ClientApiService();
    }
}