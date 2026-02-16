import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-reports',
  template: `
    <div class="reports">
      <h2>Reports & Analytics</h2>

      <div class="card">
        <h3>Donor Report</h3>
        <div class="form-group">
          <label>Region ID (optional):</label>
          <input [(ngModel)]="donorReportRegionId" placeholder="Leave empty for all regions">
        </div>
        <button class="btn btn-primary" (click)="generateDonorReport()">Generate Donor Report</button>
      </div>

      <div *ngIf="donorReport" class="card">
        <h3>Donor Report Results</h3>
        <p><strong>Generated At:</strong> {{ donorReport.generatedAt | date }}</p>
        <table class="table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Population</th>
              <th>Poverty Rate</th>
              <th>Predicted Demand</th>
              <th>Current Inventory</th>
              <th>Gap</th>
              <th>People Served</th>
              <th>People Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let region of donorReport.regions">
              <td>{{ region?.regionName }}</td>
              <td>{{ region?.population | number }}</td>
              <td>{{ region?.povertyRate }}%</td>
              <td>{{ region?.predictedDemand | number }}</td>
              <td>{{ region?.currentInventory | number }}</td>
              <td [style.color]="region?.gap > 0 ? '#dc3545' : '#28a745'">
                {{ region?.gap | number }}
              </td>
              <td>{{ region?.impact?.peopleServed | number }}</td>
              <td>{{ region?.impact?.peopleNeeded | number }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3>Forecast Report</h3>
        <div class="form-group">
          <label>Region ID:</label>
          <input [(ngModel)]="forecastReportRegionId" placeholder="Region ID">
        </div>
        <button class="btn btn-primary" (click)="generateForecastReport()">Generate Forecast Report</button>
      </div>

      <div *ngIf="forecastReport" class="card">
        <h3>Forecast Report: {{ forecastReport.region?.name }}</h3>
        <p><strong>Region Code:</strong> {{ forecastReport.region?.code }}</p>
        <p><strong>Current Inventory:</strong> {{ forecastReport.currentInventory | number }}</p>
        
        <h4>Forecasts</h4>
        <table class="table">
          <thead>
            <tr>
              <th>Target Date</th>
              <th>Predicted Demand</th>
              <th>Confidence Interval</th>
              <th>Model Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let forecast of forecastReport.forecasts">
              <td>{{ forecast.targetDate | date }}</td>
              <td>{{ forecast.predictedDemand | number }}</td>
              <td>
                <span *ngIf="forecast.confidenceInterval">
                  {{ forecast.confidenceInterval.lower | number }} - 
                  {{ forecast.confidenceInterval.upper | number }}
                </span>
              </td>
              <td>{{ forecast.modelType }}</td>
              <td>{{ forecast.status }}</td>
            </tr>
          </tbody>
        </table>

        <h4>Inventory by Category</h4>
        <table class="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of getInventoryCategories()">
              <td>{{ item.category }}</td>
              <td>{{ item.quantity | number }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [],
})
export class ReportsComponent implements OnInit {
  donorReport: any = null;
  forecastReport: any = null;
  donorReportRegionId: string = '';
  forecastReportRegionId: string = '';
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit() {}

  generateDonorReport() {
    const url = this.donorReportRegionId
      ? `${this.apiUrl}/reports/donor?regionId=${this.donorReportRegionId}`
      : `${this.apiUrl}/reports/donor`;
    
    this.http.get(url).subscribe({
      next: (data: any) => {
        this.donorReport = data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  generateForecastReport() {
    if (!this.forecastReportRegionId) {
      alert('Please enter a Region ID');
      return;
    }

    this.http
      .get(`${this.apiUrl}/reports/forecast/${this.forecastReportRegionId}`)
      .subscribe({
        next: (data: any) => {
          this.forecastReport = data;
        },
        error: (err) => {
          console.error(err);
        },
      });
  }

  getInventoryCategories() {
    if (!this.forecastReport?.inventoryByCategory) return [];
    return Object.keys(this.forecastReport.inventoryByCategory).map((category) => ({
      category,
      quantity: this.forecastReport.inventoryByCategory[category],
    }));
  }
}

