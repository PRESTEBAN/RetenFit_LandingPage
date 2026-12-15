import { ContactInfoMock } from './contact-info.mock';

export interface HeroMetric {
  value: string;
  label: string;
}

export interface HeroCta {
  label: string;
  href: string;
  external: boolean;
}

export interface HeroData {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  backgroundImage: string;
  metrics: HeroMetric[];
  card: {
    logo: string;
    logoAlt: string;
    tagline: string;
    description: string;
    primaryCta: HeroCta;
    secondaryCta: HeroCta;
  };
}

const contact = ContactInfoMock.contactInfo;

export class HeroDataMock {
  static heroData: HeroData = {
    badge: 'NUEVO · Retención inteligente para gimnasios',
    title: 'Retén a tus socios con',
    titleHighlight: 'algoritmos que anticipan su abandono',
    subtitle:
      'RetenFit convierte los registros de asistencia de tu gimnasio en alertas tempranas, para que actúes antes de perder a alguien.',
    backgroundImage: '/hero-gym.jpg',
    metrics: [
      { value: '$300-$456', label: 'Pérdida anual estimada por cada socio que se va' },
      { value: '1 mes', label: 'de prueba gratis' },
      { value: 'Cada acceso', label: 'Registrado con huella digital' },
    ],
    card: {
      logo: '/titulo-grande.jpeg',
      logoAlt: 'Logo RetenFit',
      tagline: 'Tu gimnasio, siempre lleno',
      description:
        'Convierte los datos de acceso de tu gimnasio en decisiones: alertas de riesgo, seguimiento automatizado y reportes claros para fidelizar a cada socio.',
      primaryCta: { label: 'Registrarme', href: '/registro', external: false },
      secondaryCta: {
        label: 'Hablar por WhatsApp',
        href: `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.gymWhatsappMessage)}`,
        external: true,
      },
    },
  };
}