// PhysiqueOS — Additional DB Queries (Body, Water, Supplements, Recovery, Analytics)
// All queries return safe defaults on web (no SQLite)
import { Platform } from 'react-native';
import { getDatabase } from './database';

// ─── BODY METRICS ───────────────────────────────────────

export async function logBodyMetrics(data: {
  date: string; weight?: number; waist?: number; chest?: number; arms?: number; notes?: string;
}): Promise<void> {
  if (Platform.OS === 'web') return;
  const db = await getDatabase();
  if (!db) return;
  await db.runAsync(
    `INSERT OR REPLACE INTO body_metrics (date, weight, waist, chest, arms, notes) VALUES (?, ?, ?, ?, ?, ?)`,
    [data.date, data.weight || null, data.waist || null, data.chest || null, data.arms || null, data.notes || '']
  );
}

export async function getBodyMetricsHistory(limit: number = 30): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const db = await getDatabase();
  if (!db) return [];
  return db.getAllAsync('SELECT * FROM body_metrics ORDER BY date DESC LIMIT ?', [limit]);
}

// ─── WATER TRACKING ─────────────────────────────────────

export async function logWater(date: string, amountMl: number): Promise<void> {
  if (Platform.OS === 'web') return;
  const db = await getDatabase();
  if (!db) return;
  await db.runAsync('INSERT INTO water_logs (date, amount_ml) VALUES (?, ?)', [date, amountMl]);
}

export async function getDailyWater(date: string): Promise<number> {
  if (Platform.OS === 'web') return 0;
  const db = await getDatabase();
  if (!db) return 0;
  const result = await db.getFirstAsync<{ total: number }>(
    'SELECT COALESCE(SUM(amount_ml), 0) as total FROM water_logs WHERE date = ?', [date]
  );
  return result?.total ?? 0;
}

export async function getWaterHistory(days: number = 7): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const db = await getDatabase();
  if (!db) return [];
  return db.getAllAsync(
    `SELECT date, SUM(amount_ml) as total_ml FROM water_logs 
     WHERE date >= date('now', '-' || ? || ' days') GROUP BY date ORDER BY date DESC`, [days]
  );
}

// ─── SUPPLEMENT TRACKING ────────────────────────────────

export async function logSupplement(
  date: string, supplementId: string, supplementName: string, taken: boolean
): Promise<void> {
  if (Platform.OS === 'web') return;
  const db = await getDatabase();
  if (!db) return;
  await db.runAsync(
    `INSERT OR REPLACE INTO supplement_logs (date, supplement_id, supplement_name, taken, time_taken)
     VALUES (?, ?, ?, ?, CASE WHEN ? THEN time('now') ELSE NULL END)`,
    [date, supplementId, supplementName, taken ? 1 : 0, taken ? 1 : 0]
  );
}

export async function getDailySupplements(date: string): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const db = await getDatabase();
  if (!db) return [];
  return db.getAllAsync('SELECT * FROM supplement_logs WHERE date = ?', [date]);
}

// ─── RECOVERY ───────────────────────────────────────────

export async function logRecovery(data: {
  date: string; sleepHours: number; sleepQuality: number;
  soreness: number; energy: number; stress: number;
}): Promise<void> {
  if (Platform.OS === 'web') return;
  const db = await getDatabase();
  if (!db) return;
  const score = Math.round(
    (data.sleepQuality * 0.3 + (10 - data.soreness) * 0.25 + 
     data.energy * 0.25 + (10 - data.stress) * 0.2) * 10
  );
  await db.runAsync(
    `INSERT OR REPLACE INTO recovery_logs 
     (date, sleep_hours, sleep_quality, soreness_level, energy_level, stress_level, recovery_score)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [data.date, data.sleepHours, data.sleepQuality, data.soreness, data.energy, data.stress, score]
  );
}

export async function getRecoveryScore(date: string): Promise<number> {
  if (Platform.OS === 'web') return 0;
  const db = await getDatabase();
  if (!db) return 0;
  const r = await db.getFirstAsync<{ recovery_score: number }>(
    'SELECT recovery_score FROM recovery_logs WHERE date = ?', [date]
  );
  return r?.recovery_score ?? 0;
}

// ─── STREAKS & HEATMAP ──────────────────────────────────

export async function getWorkoutStreak(): Promise<number> {
  if (Platform.OS === 'web') return 0;
  const db = await getDatabase();
  if (!db) return 0;
  const sessions = await db.getAllAsync<{ day: string }>(
    `SELECT DISTINCT date(started_at) as day FROM workout_sessions 
     WHERE completed_at IS NOT NULL ORDER BY day DESC`
  );
  if (sessions.length === 0) return 0;
  let streak = 0;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  for (let i = 0; i < sessions.length; i++) {
    const sd = new Date(sessions[i].day); sd.setHours(0, 0, 0, 0);
    const expected = new Date(today); expected.setDate(expected.getDate() - i);
    if (expected.getDay() === 0) continue;
    if (sd.getTime() === expected.getTime()) streak++;
    else break;
  }
  return streak;
}

export async function getWorkoutHeatmapData(days: number = 90): Promise<Record<string, number>> {
  if (Platform.OS === 'web') return {};
  const db = await getDatabase();
  if (!db) return {};
  const sessions = await db.getAllAsync<{ day: string; count: number }>(
    `SELECT date(started_at) as day, COUNT(*) as count FROM workout_sessions 
     WHERE completed_at IS NOT NULL AND date(started_at) >= date('now', '-' || ? || ' days')
     GROUP BY day`, [days]
  );
  const heatmap: Record<string, number> = {};
  sessions.forEach(s => { heatmap[s.day] = s.count; });
  return heatmap;
}

// ─── PHYSIQUE SCORE ─────────────────────────────────────

export async function getPhysiqueScore(): Promise<number> {
  if (Platform.OS === 'web') return 72;
  const db = await getDatabase();
  if (!db) return 72;
  const streak = await getWorkoutStreak();
  const consistencyScore = Math.min(streak / 30 * 100, 100) * 0.4;
  const prs = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM personal_records WHERE date >= date('now', '-30 days')`
  );
  const strengthScore = Math.min((prs?.count ?? 0) / 10 * 100, 100) * 0.3;
  const metrics = await db.getAllAsync<{ weight: number; waist: number }>(
    'SELECT weight, waist FROM body_metrics ORDER BY date DESC LIMIT 2'
  );
  let bodyScore = 50;
  if (metrics.length >= 2 && metrics[0].waist && metrics[1].waist) {
    bodyScore = metrics[1].waist > metrics[0].waist ? 70 : 40;
  }
  return Math.round(consistencyScore + strengthScore + bodyScore * 0.3);
}

// ─── STRENGTH PROGRESSION ───────────────────────────────

export async function getStrengthProgression(exerciseId: string, limit: number = 12): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const db = await getDatabase();
  if (!db) return [];
  return db.getAllAsync(
    `SELECT ws.started_at as date, MAX(el.weight) as max_weight,
     MAX(el.weight * el.reps) as max_volume, AVG(el.weight) as avg_weight
     FROM exercise_logs el JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE el.exercise_id = ? AND ws.completed_at IS NOT NULL
     GROUP BY ws.id ORDER BY ws.started_at DESC LIMIT ?`,
    [exerciseId, limit]
  );
}

// ─── EXPORT ─────────────────────────────────────────────

export async function exportAllData(): Promise<string> {
  if (Platform.OS === 'web') return JSON.stringify({ message: 'Export not available on web' });
  const db = await getDatabase();
  if (!db) return '{}';
  const data = {
    exportDate: new Date().toISOString(),
    sessions: await db.getAllAsync('SELECT * FROM workout_sessions'),
    exerciseLogs: await db.getAllAsync('SELECT * FROM exercise_logs'),
    bodyMetrics: await db.getAllAsync('SELECT * FROM body_metrics'),
    waterLogs: await db.getAllAsync('SELECT * FROM water_logs'),
    supplementLogs: await db.getAllAsync('SELECT * FROM supplement_logs'),
    recoveryLogs: await db.getAllAsync('SELECT * FROM recovery_logs'),
    personalRecords: await db.getAllAsync('SELECT * FROM personal_records'),
    settings: await db.getAllAsync('SELECT * FROM user_settings'),
  };
  return JSON.stringify(data, null, 2);
}
