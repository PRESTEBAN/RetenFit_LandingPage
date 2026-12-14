import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartServices } from './smart-services';
import { ServicesMock } from '../../../../core/mocks/services.mock';

describe('SmartServices', () => {
  let component: SmartServices;
  let fixture: ComponentFixture<SmartServices>;
  let element: HTMLElement;

  const cards = () => element.querySelectorAll<HTMLButtonElement>('.service-card');
  const dialog = () => element.querySelector('[role="dialog"]');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartServices],
    }).compileComponents();

    fixture = TestBed.createComponent(SmartServices);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one card per service from the mock', () => {
    expect(cards().length).toBe(ServicesMock.services.length);
    expect(cards()[0].textContent).toContain(ServicesMock.services[0].titulo);
  });

  it('should not show the modal initially', () => {
    expect(dialog()).toBeNull();
  });

  it('should open a modal with the detail when a card is clicked', async () => {
    cards()[0].click();
    await fixture.whenStable();

    const service = ServicesMock.services[0];
    expect(dialog()).not.toBeNull();
    expect(dialog()?.textContent).toContain(service.descripcionDetallada);
    expect(dialog()?.textContent).toContain(service.beneficioClave);
    expect(dialog()?.textContent).toContain(service.ejemploUso);
  });

  it('should close the modal with the close button', async () => {
    cards()[1].click();
    await fixture.whenStable();

    element.querySelector<HTMLButtonElement>('.modal__close')?.click();
    await fixture.whenStable();

    expect(dialog()).toBeNull();
  });

  it('should close the modal when Escape is pressed', async () => {
    cards()[2].click();
    await fixture.whenStable();
    expect(dialog()).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();

    expect(dialog()).toBeNull();
  });

  it('should show an empty state when there are no services', async () => {
    const original = ServicesMock.services;
    ServicesMock.services = [];
    try {
      const emptyFixture = TestBed.createComponent(SmartServices);
      await emptyFixture.whenStable();
      const emptyElement: HTMLElement = emptyFixture.nativeElement;

      expect(emptyElement.querySelectorAll('.service-card').length).toBe(0);
      expect(emptyElement.querySelector('.smart-services__empty')).not.toBeNull();
    } finally {
      ServicesMock.services = original;
    }
  });
});
