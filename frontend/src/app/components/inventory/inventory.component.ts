import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-inventory',
  template: `
    <div class="inventory">
      <h2>Inventory Management</h2>

      <div class="card">
        <h3>Add Inventory Item</h3>
        <div class="form-group">
          <label>Region ID:</label>
          <input [(ngModel)]="newItem.regionId" placeholder="Region ID">
        </div>
        <div class="form-group">
          <label>Region Code:</label>
          <input [(ngModel)]="newItem.regionCode" placeholder="e.g., REG001">
        </div>
        <div class="form-group">
          <label>Category:</label>
          <select [(ngModel)]="newItem.category">
            <option value="produce">Produce</option>
            <option value="canned">Canned</option>
            <option value="dairy">Dairy</option>
            <option value="meat">Meat</option>
            <option value="grains">Grains</option>
          </select>
        </div>
        <div class="form-group">
          <label>Item Name:</label>
          <input [(ngModel)]="newItem.itemName" placeholder="Item name">
        </div>
        <div class="form-group">
          <label>Quantity:</label>
          <input type="number" [(ngModel)]="newItem.quantity" placeholder="0">
        </div>
        <div class="form-group">
          <label>Unit:</label>
          <select [(ngModel)]="newItem.unit">
            <option value="lbs">Pounds</option>
            <option value="units">Units</option>
            <option value="cases">Cases</option>
          </select>
        </div>
        <button class="btn btn-primary" (click)="addItem()">Add Item</button>
      </div>

      <div *ngIf="message" [class]="messageType">{{ message }}</div>

      <div class="card">
        <h3>Current Inventory</h3>
        <div *ngIf="loading" class="loading">Loading inventory...</div>
        <table *ngIf="!loading" class="table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Category</th>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of inventory">
              <td>{{ item.regionCode }}</td>
              <td>{{ item.category }}</td>
              <td>{{ item.itemName }}</td>
              <td>{{ item.quantity | number }}</td>
              <td>{{ item.unit }}</td>
              <td>{{ item.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card" *ngIf="redistributions.length > 0">
        <h3>Redistribution Suggestions</h3>
        <table class="table">
          <thead>
            <tr>
              <th>From Region</th>
              <th>To Region</th>
              <th>Quantity</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let redist of redistributions">
              <td>{{ redist.fromRegionId }}</td>
              <td>{{ redist.toRegionId }}</td>
              <td>{{ redist.quantity }}</td>
              <td>{{ redist.priority }}</td>
              <td>{{ redist.status }}</td>
              <td>
                <button class="btn btn-success" (click)="approveRedistribution(redist._id)">
                  Approve
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [],
})
export class InventoryComponent implements OnInit {
  inventory: any[] = [];
  redistributions: any[] = [];
  loading = true;
  message: string | null = null;
  messageType: string = '';
  newItem = {
    regionId: '',
    regionCode: '',
    category: 'produce',
    itemName: '',
    quantity: 0,
    unit: 'lbs',
  };
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadInventory();
    this.loadRedistributions();
  }

  loadInventory() {
    this.loading = true;
    this.http.get(`${this.apiUrl}/inventory`).subscribe({
      next: (data: any) => {
        this.inventory = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  loadRedistributions() {
    this.http.get(`${this.apiUrl}/inventory/redistribution/all`).subscribe({
      next: (data: any) => {
        this.redistributions = data.filter((r: any) => r.status === 'suggested');
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  addItem() {
    if (!this.newItem.regionId || !this.newItem.itemName || !this.newItem.quantity) {
      this.message = 'Please fill in all required fields';
      this.messageType = 'error';
      return;
    }

    this.http.post(`${this.apiUrl}/inventory`, this.newItem).subscribe({
      next: () => {
        this.message = 'Item added successfully!';
        this.messageType = 'success';
        this.loadInventory();
        this.newItem = {
          regionId: '',
          regionCode: '',
          category: 'produce',
          itemName: '',
          quantity: 0,
          unit: 'lbs',
        };
      },
      error: (err) => {
        this.message = 'Failed to add item';
        this.messageType = 'error';
        console.error(err);
      },
    });
  }

  approveRedistribution(id: string) {
    this.http
      .patch(`${this.apiUrl}/inventory/redistribution/${id}/status`, { status: 'approved' })
      .subscribe({
        next: () => {
          this.message = 'Redistribution approved!';
          this.messageType = 'success';
          this.loadRedistributions();
        },
        error: (err) => {
          this.message = 'Failed to approve redistribution';
          this.messageType = 'error';
          console.error(err);
        },
      });
  }
}

