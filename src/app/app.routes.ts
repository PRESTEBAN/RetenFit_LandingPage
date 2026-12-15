import { Routes } from '@angular/router';
import { Landing } from './features/landing/landing';
import { RegisterComponent } from './features/register/register.component';

export const routes: Routes = [
  { path: '', component: Landing, pathMatch: 'full' },
  { path: 'agendar-cita', component: RegisterComponent },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: '' }
];  