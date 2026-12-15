import { Routes } from '@angular/router';
import { Landing } from './features/landing/landing';
import { RegisterComponent } from './features/register/register.component';
import { SmartServices } from './features/landing/components/smart-services/smart-services';
import { BiometricHardware } from './features/landing/components/biometric-hardware/biometric-hardware';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'servicios', component: SmartServices },
  { path: 'hardware', component: BiometricHardware },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: '' }
];