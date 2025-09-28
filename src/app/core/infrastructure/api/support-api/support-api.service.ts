import { Injectable } from '@angular/core';
import { SupportDashboardData } from '../../../models/dashboard-data.model';

@Injectable({
  providedIn: 'root'
})
export class SupportApiService {
  fetchDashboardData():SupportDashboardData {
    return {
      role: 'support',
      data: 'Support specific data',
      lastUpdated: new Date(),
      tickets: ['ticket1', 'ticket2'],
      supportTickets: ['supportTicket1', 'supportTicket2']
    };
  }
}
