import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/layout/navbar/navbar.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { BiometricHardware } from './features/landing/components/biometric-hardware/biometric-hardware';
import { HeroBanner } from './features/landing/components/hero-banner/hero-banner';
import { SmartServices } from './features/landing/components/smart-services/smart-services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BiometricHardware, HeroBanner, SmartServices],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}