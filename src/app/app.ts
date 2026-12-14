import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { BiometricHardwareComponent} from './shared/components/biometric-hardware/biometric-hardware.component';
import { HeroBanner } from './features/landing/components/hero-banner/hero-banner';
import { SmartServices } from './features/landing/components/smart-services/smart-services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BiometricHardwareComponent, HeroBanner, SmartServices],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}