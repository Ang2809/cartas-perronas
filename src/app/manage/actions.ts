'use server';

import { query, Card } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function getCards(): Promise<Card[]> {
  const res = await query('SELECT * FROM cards ORDER BY created_at DESC');
  return res.rows;
}

export async function addCard(formData: FormData) {
  const name = formData.get('name') as string;
  const attack = parseInt(formData.get('attack') as string, 10);
  const defense = parseInt(formData.get('defense') as string, 10);
  const photo_url = formData.get('photo_url') as string;
  const effect = (formData.get('effect') as string) || 'none';

  await query('INSERT INTO cards (name, attack, defense, photo_url, effect) VALUES ($1, $2, $3, $4, $5)', [
    name, attack, defense, photo_url, effect
  ]);
  
  revalidatePath('/manage');
}

export async function editCard(formData: FormData) {
  const id = parseInt(formData.get('id') as string, 10);
  const name = formData.get('name') as string;
  const attack = parseInt(formData.get('attack') as string, 10);
  const defense = parseInt(formData.get('defense') as string, 10);
  const photo_url = formData.get('photo_url') as string;
  const effect = (formData.get('effect') as string) || 'none';

  await query('UPDATE cards SET name=$1, attack=$2, defense=$3, photo_url=$4, effect=$5 WHERE id=$6', [
    name, attack, defense, photo_url, effect, id
  ]);
  
  revalidatePath('/manage');
}

export async function deleteCard(formData: FormData) {
  const id = parseInt(formData.get('id') as string, 10);
  await query('DELETE FROM cards WHERE id=$1', [id]);
  revalidatePath('/manage');
}
