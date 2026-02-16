import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ForecastsComponent } from './components/forecasts/forecasts.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { ScenariosComponent } from './components/scenarios/scenarios.component';
import { ReportsComponent } from './components/reports/reports.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'forecasts', component: ForecastsComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: 'scenarios', component: ScenariosComponent },
  { path: 'reports', component: ReportsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

