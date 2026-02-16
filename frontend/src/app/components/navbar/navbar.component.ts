import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <nav style="background-color: #007bff; color: white; padding: 15px 0; margin-bottom: 20px;">
      <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
        <h1 style="margin: 0; font-size: 24px;">Food Assistance Network</h1>
        <div style="display: flex; gap: 20px;">
          <a routerLink="/dashboard" routerLinkActive="active" style="color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px;">Dashboard</a>
          <a routerLink="/forecasts" routerLinkActive="active" style="color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px;">Forecasts</a>
          <a routerLink="/inventory" routerLinkActive="active" style="color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px;">Inventory</a>
          <a routerLink="/scenarios" routerLinkActive="active" style="color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px;">Scenarios</a>
          <a routerLink="/reports" routerLinkActive="active" style="color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px;">Reports</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .active {
      background-color: rgba(255, 255, 255, 0.2) !important;
    }
  `],
})
export class NavbarComponent {}

