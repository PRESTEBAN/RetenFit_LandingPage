import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BiometricHardware } from './biometric-hardware';

describe('BiometricHardware', () => {
  let component: BiometricHardware;
  let fixture: ComponentFixture<BiometricHardware>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BiometricHardware],
    }).compileComponents();

    fixture = TestBed.createComponent(BiometricHardware);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
