import { Injectable } from '@angular/core';
import { UserDashboardData } from '../../../models/dashboard-data.model';

@Injectable({
  providedIn: 'root'
})
export class ClientApiService {
  fetchDashboardData(): UserDashboardData {
    return {
      role: 'user',
      data: 'User specific data',
      lastUpdated: new Date(),
      userPreferences: { theme: 'dark', notifications: true },
      orders: ['order1', 'order2', 'order3']
    };
  }
}
