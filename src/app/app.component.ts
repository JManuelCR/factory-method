import { Component, Inject, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardData } from './core/models/dashboard-data.model';
import { JsonPipe } from '@angular/common';
import { ApiService } from './core/services/api/api.service';
import { API_SERVICE } from './core/services/api/api.token';
import { ANALYTICS_SERVICE } from './core/services/analytics/analytics.token';
import { AnalyticsService } from './core/services/analytics/analytics.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    JsonPipe
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'factory-method';
  public data: DashboardData | null = null;
  private apiService = inject<ApiService>(API_SERVICE);
  private analyticsService = inject<AnalyticsService>(ANALYTICS_SERVICE);
  constructor() {}
  ngOnInit(): void {
    this.data = this.apiService.fetchDashboardData();
    this.analyticsService.trackEvent('fetchDashboardData', { timestamp: { value: Date.now() } });
  }
}
