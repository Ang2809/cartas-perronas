import { getCards } from '@/app/manage/actions';
import { initDb } from '@/lib/db';
import CardsClient from './CardsClient';

export const dynamic = 'force-dynamic';

export default async function CardsPage() {
  await initDb();
  const cards = await getCards();
  return <CardsClient cards={cards} />;
}
