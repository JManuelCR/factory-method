import { Injectable } from '@angular/core';
import { AdminDashboardData } from '../../../models/dashboard-data.model';

@Injectable({
  providedIn: 'root'
})
export class AdminApiService {
fetchDashboardData(): AdminDashboardData {
 return{
  role: 'admin',
  data: 'Admin specific data',
  lastUpdated: new Date(),
  metrics: [100, 200, 300],
  adminPanelAccess: true
 }
}
}
