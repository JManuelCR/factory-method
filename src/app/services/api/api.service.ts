import { DashboardData } from '../../models/dashboard-data.model';

export interface ApiService {
  fetchDashboardData(): DashboardData;
}
