import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';

import * as schema from './schema';

// enableChangeListener est nécessaire pour useLiveQuery (rafraîchissement automatique)
export const expoDb = openDatabaseSync('recettes.db', { enableChangeListener: true });

// SQLite n'applique les clés étrangères (et donc ON DELETE CASCADE) que si on le demande
expoDb.execSync('PRAGMA foreign_keys = ON;');

export const db = drizzle(expoDb, { schema });
