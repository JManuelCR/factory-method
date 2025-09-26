import { TestBed } from '@angular/core/testing';

import { ApiService } from './api.service';
import { API_SERVICE } from '../api.token';
import { ClientApiService } from '../client-api/client-api.service';

describe('ApiService', () => {
  let service: ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
providers: [{ provide: API_SERVICE, useClass: ClientApiService }]
    });
    service = TestBed.inject(API_SERVICE);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
