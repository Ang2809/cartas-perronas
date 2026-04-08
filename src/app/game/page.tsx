import { getCards } from '@/app/manage/actions';
import { initDb } from '@/lib/db';
import GameClient from './GameClient';

export const dynamic = 'force-dynamic';

export default async function GamePage() {
  await initDb();
  const cards = await getCards();
  return <GameClient cards={cards} />;
}
