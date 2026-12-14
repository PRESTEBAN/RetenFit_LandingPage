import { ServicesMock } from './services.mock';

describe('ServicesMock', () => {
  it('should create an instance', () => {
    expect(new ServicesMock()).toBeTruthy();
  });

  it('should expose 6 services', () => {
    expect(ServicesMock.services.length).toBe(6);
  });

  it('should have unique ids', () => {
    const ids = ServicesMock.services.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should have every field filled in', () => {
    for (const s of ServicesMock.services) {
      expect(s.titulo).toBeTruthy();
      expect(s.icono).toBeTruthy();
      expect(s.resumenCorto).toBeTruthy();
      expect(s.descripcionDetallada).toBeTruthy();
      expect(s.beneficioClave).toBeTruthy();
      expect(s.ejemploUso).toBeTruthy();
    }
  });
});