import { Component, Inject, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardData } from './models/dashboard-data.model';
import { API_SERVICE } from './services/api.token';
import { JsonPipe } from '@angular/common';
import { ApiService } from './services/api/api.service';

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
  constructor() {}
  ngOnInit(): void {
    this.data = this.apiService.fetchDashboardData();
    debugger
  }
}
