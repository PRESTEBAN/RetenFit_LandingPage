import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartServices } from './smart-services';

describe('SmartServices', () => {
  let component: SmartServices;
  let fixture: ComponentFixture<SmartServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartServices],
    }).compileComponents();

    fixture = TestBed.createComponent(SmartServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
