import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-scenarios',
  template: `
    <div class="scenarios">
      <h2>Scenario Simulation</h2>

      <div class="card">
        <h3>Create New Scenario</h3>
        <div class="form-group">
          <label>Scenario Name:</label>
          <input [(ngModel)]="newScenario.name" placeholder="e.g., High Demand Scenario">
        </div>
        <div class="form-group">
          <label>Description:</label>
          <textarea [(ngModel)]="newScenario.description" rows="3"></textarea>
        </div>
        <div class="form-group">
          <label>Region ID:</label>
          <input [(ngModel)]="newScenario.regionId" placeholder="Region ID">
        </div>
        <div class="form-group">
          <label>Demand Multiplier:</label>
          <input type="number" [(ngModel)]="newScenario.parameters.demandMultiplier" step="0.1" value="1.0">
        </div>
        <div class="form-group">
          <label>Inventory Adjustment:</label>
          <input type="number" [(ngModel)]="newScenario.parameters.inventoryAdjustment" value="0">
        </div>
        <button class="btn btn-primary" (click)="createScenario()">Create Scenario</button>
      </div>

      <div *ngIf="message" [class]="messageType">{{ message }}</div>

      <div class="card">
        <h3>Scenarios</h3>
        <div *ngIf="loading" class="loading">Loading scenarios...</div>
        <table *ngIf="!loading" class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Region ID</th>
              <th>Status</th>
              <th>Predicted Demand</th>
              <th>Inventory Gap</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let scenario of scenarios">
              <td>{{ scenario.name }}</td>
              <td>{{ scenario.regionId }}</td>
              <td>{{ scenario.status }}</td>
              <td>{{ scenario.results?.predictedDemand | number }}</td>
              <td [style.color]="scenario.results?.inventoryGap > 0 ? '#dc3545' : '#28a745'">
                {{ scenario.results?.inventoryGap | number }}
              </td>
              <td>
                <button
                  *ngIf="scenario.status === 'draft'"
                  class="btn btn-success"
                  (click)="runScenario(scenario._id)"
                >
                  Run
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card" *ngIf="selectedScenario">
        <h3>Scenario Results: {{ selectedScenario.name }}</h3>
        <div *ngIf="selectedScenario.results">
          <p><strong>Predicted Demand:</strong> {{ selectedScenario.results.predictedDemand | number }}</p>
          <p><strong>Inventory Gap:</strong> {{ selectedScenario.results.inventoryGap | number }}</p>
          <h4>Recommendations:</h4>
          <ul>
            <li *ngFor="let rec of selectedScenario.results.recommendations">{{ rec }}</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    textarea {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
    }
  `],
})
export class ScenariosComponent implements OnInit {
  scenarios: any[] = [];
  selectedScenario: any = null;
  loading = true;
  message: string | null = null;
  messageType: string = '';
  newScenario = {
    name: '',
    description: '',
    regionId: '',
    parameters: {
      demandMultiplier: 1.0,
      inventoryAdjustment: 0,
    },
  };
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadScenarios();
  }

  loadScenarios() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/scenarios`).subscribe({
      next: (data: any) => {
        this.scenarios = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  createScenario() {
    if (!this.newScenario.name || !this.newScenario.regionId) {
      this.message = 'Please fill in all required fields';
      this.messageType = 'error';
      return;
    }

    this.http.post(`${this.apiUrl}/scenarios`, this.newScenario).subscribe({
      next: (data: any) => {
        this.message = 'Scenario created successfully!';
        this.messageType = 'success';
        this.loadScenarios();
        this.newScenario = {
          name: '',
          description: '',
          regionId: '',
          parameters: {
            demandMultiplier: 1.0,
            inventoryAdjustment: 0,
          },
        };
      },
      error: (err) => {
        this.message = 'Failed to create scenario';
        this.messageType = 'error';
        console.error(err);
      },
    });
  }

  runScenario(id: string) {
    this.http.post(`${this.apiUrl}/scenarios/run`, { scenarioId: id }).subscribe({
      next: (data: any) => {
        this.message = 'Scenario run completed!';
        this.messageType = 'success';
        this.selectedScenario = data;
        this.loadScenarios();
      },
      error: (err) => {
        this.message = 'Failed to run scenario';
        this.messageType = 'error';
        console.error(err);
      },
    });
  }
}

