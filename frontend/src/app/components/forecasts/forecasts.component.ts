import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-forecasts',
  template: `
    <div class="forecasts">
      <h2>AI-Powered Demand Forecasts</h2>

      <div class="card">
        <h3>Generate New Forecast</h3>
        <div class="form-group">
          <label>Region Code:</label>
          <input [(ngModel)]="newForecast.regionCode" placeholder="e.g., REG001">
        </div>
        <div class="form-group">
          <label>Region ID:</label>
          <input [(ngModel)]="newForecast.regionId" placeholder="Region ID">
        </div>
        <div class="form-group">
          <label>Target Date:</label>
          <input type="date" [(ngModel)]="newForecast.targetDate">
        </div>
        <div class="form-group">
          <label>Model Type:</label>
          <select [(ngModel)]="newForecast.modelType">
            <option value="prophet">Prophet</option>
            <option value="xgboost">XGBoost</option>
          </select>
        </div>
        <button class="btn btn-primary" (click)="generateForecast()" [disabled]="generating">
          {{ generating ? 'Generating...' : 'Generate Forecast' }}
        </button>
      </div>

      <div *ngIf="message" [class]="messageType">{{ message }}</div>

      <div class="card">
        <h3>Active Forecasts</h3>
        <div *ngIf="loading" class="loading">Loading forecasts...</div>
        <table *ngIf="!loading" class="table">
          <thead>
            <tr>
              <th>Region Code</th>
              <th>Target Date</th>
              <th>Predicted Demand</th>
              <th>Confidence Interval</th>
              <th>Model Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let forecast of forecasts">
              <td>{{ forecast.regionCode }}</td>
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
      </div>
    </div>
  `,
  styles: [],
})
export class ForecastsComponent implements OnInit {
  forecasts: any[] = [];
  loading = true;
  generating = false;
  message: string | null = null;
  messageType: string = '';
  newForecast = {
    regionId: '',
    regionCode: '',
    targetDate: '',
    modelType: 'prophet',
  };
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadForecasts();
  }

  loadForecasts() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/forecasts/active`).subscribe({
      next: (data: any) => {
        this.forecasts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  generateForecast() {
    if (!this.newForecast.regionId || !this.newForecast.regionCode || !this.newForecast.targetDate) {
      this.message = 'Please fill in all required fields';
      this.messageType = 'error';
      return;
    }

    this.generating = true;
    this.message = null;

    const payload = {
      ...this.newForecast,
      targetDate: new Date(this.newForecast.targetDate).toISOString(),
    };

    this.http.post(`${this.apiUrl}/forecasts/generate`, payload).subscribe({
      next: (data: any) => {
        this.message = 'Forecast generated successfully!';
        this.messageType = 'success';
        this.generating = false;
        this.loadForecasts();
        this.newForecast = {
          regionId: '',
          regionCode: '',
          targetDate: '',
          modelType: 'prophet',
        };
      },
      error: (err) => {
        this.message = 'Failed to generate forecast. Make sure the AI service is running.';
        this.messageType = 'error';
        this.generating = false;
        console.error(err);
      },
    });
  }
}

