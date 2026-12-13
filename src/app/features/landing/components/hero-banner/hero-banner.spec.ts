import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HeroBanner } from './hero-banner';
import { HeroDataMock } from '../../../../core/mocks/hero-data.mock';

describe('HeroBanner', () => {
  let component: HeroBanner;
  let fixture: ComponentFixture<HeroBanner>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroBanner],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroBanner);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title, subtitle and metrics from the mock', () => {
    const data = HeroDataMock.heroData;
    expect(element.querySelector('h1')?.textContent).toContain(data.title);
    expect(element.querySelector('.hero__subtitle')?.textContent).toContain(data.subtitle);
    expect(element.querySelectorAll('.hero__metric').length).toBe(data.metrics.length);
    expect(element.textContent).toContain('+35%');
  });

  it('should render the featured card with register and WhatsApp CTAs', () => {
    const buttons = element.querySelectorAll<HTMLAnchorElement>('.hero-card .btn');
    expect(buttons.length).toBe(2);
    expect(buttons[0].getAttribute('href')).toBe('/registro');
    expect(buttons[1].getAttribute('href')).toContain('https://wa.me/');
  });
});
