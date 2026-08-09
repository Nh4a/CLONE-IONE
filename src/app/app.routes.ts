import { Routes } from '@angular/router';
import { Detail } from './pages/detail/detail';

export const routes: Routes = [
  { path: 'product/:id', component: Detail },
  { path: '', redirectTo: 'product/3', pathMatch: 'full' },
];
