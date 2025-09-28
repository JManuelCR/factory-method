import { AdminApiService } from "../infrastructure/api/admin-api/admin-api.service";

export type DashboardData =
| AdminDashboardData
| UserDashboardData
| SupportDashboardData;

export interface AdminDashboardData {
    role: 'admin';
    data: string;
    lastUpdated: Date;
    metrics: number[];
    adminPanelAccess: boolean;
}

export interface UserDashboardData {
    role: 'user';
    data: string;
    lastUpdated: Date;
    userPreferences: Record<string, any>;
    orders: string[];
}
export interface SupportDashboardData {
    role: 'support';
    data:string;
    lastUpdated: Date;
    tickets: string[];
    supportTickets: string[];
}