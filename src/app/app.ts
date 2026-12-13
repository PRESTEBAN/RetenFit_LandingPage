import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { BiometricHardwareComponent} from './shared/components/biometric-hardware/biometric-hardware.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BiometricHardwareComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}