import { getCards } from './actions';
import { initDb } from '@/lib/db';
import ManagePageClient from './ManagePageClient';

export default async function Manage() {
  await initDb(); // Ensure table exists
  const cards = await getCards();
  return <ManagePageClient cards={cards} />;
}
