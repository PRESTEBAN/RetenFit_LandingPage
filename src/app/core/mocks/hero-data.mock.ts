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
    title: 'Retén a tus clientes con',
    titleHighlight: 'algoritmos que anticipan su abandono',
    subtitle:
      'RetenFit analiza la asistencia y el comportamiento de tus socios para detectar riesgos de deserción a tiempo y activar acciones que los mantienen entrenando.',
    backgroundImage: '/hero-gym.jpg',
    metrics: [
      { value: '+35%', label: 'retención trimestral' },
      { value: '-28%', label: 'bajas en el primer mes' },
      { value: '24/7', label: 'monitoreo de asistencia' },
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