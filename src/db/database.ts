// PhysiqueOS — Database Initialization & Connection
// Handles web platform gracefully (SQLite is native-only)
import { Platform } from 'react-native';

let db: any = null;

export async function getDatabase(): Promise<any> {
  if (Platform.OS === 'web') return null;
  if (db) return db;
  const SQLite = require('expo-sqlite');
  db = await SQLite.openDatabaseAsync('physiqueos.db');
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  return db;
}

export async function initializeDatabase(): Promise<void> {
  if (Platform.OS === 'web') {
    console.log('[PhysiqueOS] Running on web — SQLite skipped, using in-memory state');
    return;
  }
  const { CREATE_TABLES_SQL, DEFAULT_SETTINGS } = require('./schema');
  const database = await getDatabase();
  if (!database) return;
  await database.execAsync(CREATE_TABLES_SQL);
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await database.runAsync(
      'INSERT OR IGNORE INTO user_settings (key, value) VALUES (?, ?)',
      [key, value]
    );
  }
}

export async function getSetting(key: string): Promise<string | null> {
  const database = await getDatabase();
  if (!database) return null;
  const result = await database.getFirstAsync<{ value: string }>(
    'SELECT value FROM user_settings WHERE key = ?', [key]
  );
  return result?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const database = await getDatabase();
  if (!database) return;
  await database.runAsync(
    'INSERT OR REPLACE INTO user_settings (key, value, updated_at) VALUES (?, ?, datetime("now"))',
    [key, value]
  );
}
