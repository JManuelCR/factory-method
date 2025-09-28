import { UsersService } from '../../core/users/users.service';
import { AdminApiService } from '../admin-api/admin-api.service';
import { ApiService } from '../api/api.service';
import { ClientApiService } from '../client-api/client-api.service';
import { SupportApiService } from '../support-api/support-api.service';
import { apiFactory } from './api.factory';

describe('apiFactory', () => {
  let mockUserService: jasmine.SpyObj<UsersService>;

  beforeEach(() => {
    mockUserService = jasmine.createSpyObj('UsersService', ['getUserRole']);
  });

  it('should return AdminApiService for admin role', () => {
    mockUserService.getUserRole.and.returnValue('admin');
    const result: ApiService = apiFactory(mockUserService);

    expect(result instanceof AdminApiService).toBeTrue();
  });
  it('should return SupportApiService for support role', () => {
    mockUserService.getUserRole.and.returnValue('support');
    const result: ApiService = apiFactory(mockUserService);

    expect(result instanceof SupportApiService).toBeTrue();
  });
  it('should return ClientApiService for client role', () => {
    mockUserService.getUserRole.and.returnValue('client');
    const result: ApiService = apiFactory(mockUserService);

    expect(result instanceof ClientApiService).toBeTrue();
  });
  it('should return ClientApiService for unknown role', () => {
    mockUserService.getUserRole.and.returnValue('unknown');
    const result: ApiService = apiFactory(mockUserService);

    expect(result instanceof ClientApiService).toBeTrue();
  });
});
