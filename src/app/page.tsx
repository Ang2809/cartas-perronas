import { getCards } from '@/app/manage/actions';
import { Card } from '@/lib/db';
import { initDb } from '@/lib/db';
import MenuClient from './MenuClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  await initDb();
  let cards: Card[] = [];
  try {
    cards = await getCards();
  } catch (e) {
    console.error('No se pudo conectar a BD', e);
  }
  return <MenuClient cards={cards} />;
}
