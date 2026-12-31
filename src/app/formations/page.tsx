import type { Metadata } from 'next';
import { FormationsPage } from '@/components/FormationsPage';

export const metadata: Metadata = {
  title: 'DIGITAL SKILL — Formations',
  description:
    'Des parcours pratiques selon la règle 20/60/20 pour bâtir un MVP fonctionnel, déployé et compris à 100 %.',
};

export default function Page() {
  return <FormationsPage />;
}
