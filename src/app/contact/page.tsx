import type { Metadata } from 'next';
import { ContactPage } from '@/components/ContactPage';

export const metadata: Metadata = {
  title: 'DIGITAL SKILL — Contact',
  description:
    "Une question sur le mentorat de 12 semaines, les modalités de cohorte ou le diagnostic initial ? Contactez directement l'équipe pédagogique Digital Skill.",
};

export default function Page() {
  return <ContactPage />;
}
