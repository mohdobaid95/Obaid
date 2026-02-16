import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard">
      <h2>Dashboard Overview</h2>
      
      <div *ngIf="loading" class="loading">Loading dashboard data...</div>
      <div *ngIf="error" class="error">{{ error }}</div>

      <div *ngIf="summary" class="dashboard-content">
        <div class="stats-grid">
          <div class="stat-card">
            <h3>Total Regions</h3>
            <p class="stat-value">{{ summary.totalRegions }}</p>
          </div>
          <div class="stat-card">
            <h3>Active Forecasts</h3>
            <p class="stat-value">{{ summary.activeForecasts }}</p>
          </div>
          <div class="stat-card">
            <h3>Pending Redistributions</h3>
            <p class="stat-value">{{ summary.pendingRedistributions }}</p>
          </div>
          <div class="stat-card">
            <h3>Total Predicted Demand</h3>
            <p class="stat-value">{{ summary.totalPredictedDemand | number }}</p>
          </div>
        </div>

        <div class="card">
          <h3>Regional Overview</h3>
          <table class="table">
            <thead>
              <tr>
                <th>Region</th>
                <th>Code</th>
                <th>Predicted Demand</th>
                <th>Current Inventory</th>
                <th>Gap</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let region of summary.regions">
                <td>{{ region.name }}</td>
                <td>{{ region.code }}</td>
                <td>{{ region.predictedDemand | number }}</td>
                <td>{{ region.currentInventory | number }}</td>
                <td [style.color]="region.gap > 0 ? '#dc3545' : '#28a745'">
                  {{ region.gap | number }}
                </td>
                <td>
                  <span [style.color]="region.gap > 0 ? '#dc3545' : '#28a745'">
                    {{ region.gap > 0 ? 'Deficit' : 'Surplus' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 20px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .stat-card h3 {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #666;
      font-weight: 500;
    }

    .stat-value {
      font-size: 32px;
      font-weight: bold;
      color: #007bff;
      margin: 0;
    }
  `],
})
export class DashboardComponent implements OnInit {
  summary: any = null;
  loading = true;
  error: string | null = null;
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;
    this.error = null;
    this.http.get(`${this.apiUrl}/reports/dashboard`).subscribe({
      next: (data: any) => {
        this.summary = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load dashboard data. Make sure the backend is running.';
        this.loading = false;
        console.error(err);
      },
    });
  }
}

