import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login-component/login-component';
import { LoanListComponent } from './features/loans/loan-list/loan-list';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'loans',
    component: LoanListComponent
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
