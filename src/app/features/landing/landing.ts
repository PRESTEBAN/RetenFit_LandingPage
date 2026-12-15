import { Component } from '@angular/core';
import { HeroBanner } from './components/hero-banner/hero-banner';
import { SmartServices } from './components/smart-services/smart-services';
import { BiometricHardware } from './components/biometric-hardware/biometric-hardware';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [HeroBanner, SmartServices, BiometricHardware],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {}