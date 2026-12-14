import type { Certification, EducationItem, Localized } from '../lib/types';

export const education: EducationItem[] = [
  {
    institution: 'UNAD',
    credential: {
      en: 'B.S. Systems Engineering',
      es: 'Ingeniería de Sistemas',
    },
    dates: '2026',
  },
  {
    institution: 'Universidad de Pamplona',
    credential: {
      en: 'B.A. Social Sciences Education and Local Development',
      es: 'Licenciatura en Educación en Ciencias Sociales y Desarrollo Local',
    },
    dates: '2019 – 2026',
  },
  {
    institution: 'ISER',
    credential: {
      en: 'Associate Degree, Network and Telecommunication Systems Management',
      es: 'Tecnología en Gestión de Sistemas de Redes y Telecomunicaciones',
    },
    dates: '2019 – 2022',
  },
  {
    institution: 'SENA',
    credential: {
      en: 'Associate Degree, Systems / Software',
      es: 'Tecnología en Sistemas / Software',
    },
    dates: '2016 – 2018',
  },
];

export const certifications: Certification[] = [
  { name: 'AWS Certified Cloud Practitioner (CLF-C02)' },
  { name: 'AWS Solutions Architect – Fundamentals' },
  { name: 'Introduction to Modern AI' },
];

export const languages: Localized[] = [
  { en: 'Spanish — Native', es: 'Español — Nativo' },
  { en: 'English — Professional', es: 'Inglés — Profesional' },
];
