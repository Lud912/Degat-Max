import { createClient } from '@supabase/supabase-js';
import { questions } from '../data/questions';

const url = process.env.SUPABASE_URL || '';
const key = process.env.SUPABASE_SERVICE_KEY || '';
const supabase = createClient(url, key);

async function seed() {
  if (!url || !key) {
    console.error('Veuillez définir SUPABASE_URL et SUPABASE_SERVICE_KEY dans le .env.');
    process.exit(1);
  }
  // Use upsert with onConflict on `id` to avoid inserting duplicates when run multiple times
  const { data, error } = await supabase.from('questions').upsert(questions as any, { onConflict: 'id' }) as { data: unknown[] | null; error: any };
  if (error) {
    console.error('Erreur de seed:', error.message);
    process.exit(1);
  }
  console.log('Seed OK', Array.isArray(data) ? data.length : 0, 'questions insérées.');
}

seed();
