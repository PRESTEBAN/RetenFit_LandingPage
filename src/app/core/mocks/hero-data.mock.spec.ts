import { HeroDataMock } from './hero-data.mock';
import { ContactInfoMock } from './contact-info.mock';

describe('HeroDataMock', () => {
  it('should create an instance', () => {
    expect(new HeroDataMock()).toBeTruthy();
  });

  it('should expose hero texts and retention metrics', () => {
    const data = HeroDataMock.heroData;
    expect(data.title).toBeTruthy();
    expect(data.subtitle).toBeTruthy();
    expect(data.metrics.some((m) => m.value === '+35%')).toBe(true);
  });

  it('should expose CTA routes for register and WhatsApp', () => {
    const { primaryCta, secondaryCta } = HeroDataMock.heroData.card;
    expect(primaryCta.external).toBe(false);
    expect(primaryCta.href).toBe('/registro');
    expect(secondaryCta.external).toBe(true);
    expect(secondaryCta.href.startsWith('https://wa.me/')).toBe(true);
    expect(secondaryCta.href).toContain(ContactInfoMock.contactInfo.whatsappNumber);
  });
});
