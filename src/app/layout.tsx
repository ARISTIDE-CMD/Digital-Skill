import type { Metadata } from 'next';
import { Montserrat, Spline_Sans_Mono } from 'next/font/google';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DIGITAL SKILL — Mentorat Génie Logiciel 2027',
  description:
    "12 semaines d'accompagnement intensif pour maîtriser votre projet de soutenance Génie Logiciel 2027 : méthode 20/60/20, IA encadrée, cloud gratuit et préparation au jury.",
  openGraph: {
    title: 'DIGITAL SKILL — Mentorat Génie Logiciel 2027',
    description:
      "12 semaines d'accompagnement intensif pour maîtriser votre projet de soutenance Génie Logiciel 2027 : méthode 20/60/20, IA encadrée, cloud gratuit et préparation au jury.",
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DIGITAL SKILL — Mentorat Génie Logiciel 2027',
    description:
      "12 semaines d'accompagnement intensif pour maîtriser votre projet de soutenance Génie Logiciel 2027 : méthode 20/60/20, IA encadrée, cloud gratuit et préparation au jury.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`scroll-smooth ${montserrat.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary-container selection:text-light-primary">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
