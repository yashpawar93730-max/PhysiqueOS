// PhysiqueOS — Database Query Layer (Workout Sessions & Exercise Logs)
// All queries return safe defaults on web (no SQLite)
import { Platform } from 'react-native';
import { getDatabase } from './database';

// ─── WORKOUT SESSIONS ───────────────────────────────────

export async function createWorkoutSession(
  templateId: string, workoutName: string
): Promise<number> {
  if (Platform.OS === 'web') return Date.now();
  const database = await getDatabase();
  if (!database) return Date.now();
  const result = await database.runAsync(
    `INSERT INTO workout_sessions (workout_template_id, workout_name, started_at)
     VALUES (?, ?, datetime('now'))`,
    [templateId, workoutName]
  );
  return result.lastInsertRowId;
}

export async function completeWorkoutSession(
  sessionId: number, durationMinutes: number, totalVolume: number,
  setsCompleted: number, setsTarget: number, notes?: string
): Promise<void> {
  if (Platform.OS === 'web') return;
  const database = await getDatabase();
  if (!database) return;
  await database.runAsync(
    `UPDATE workout_sessions SET completed_at = datetime('now'), 
     duration_minutes = ?, total_volume = ?, total_sets_completed = ?,
     total_sets_target = ?, notes = ? WHERE id = ?`,
    [durationMinutes, totalVolume, setsCompleted, setsTarget, notes || '', sessionId]
  );
}

export async function getRecentSessions(limit: number = 30): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const database = await getDatabase();
  if (!database) return [];
  return database.getAllAsync(
    `SELECT * FROM workout_sessions WHERE completed_at IS NOT NULL 
     ORDER BY started_at DESC LIMIT ?`, [limit]
  );
}

// ─── EXERCISE LOGS ──────────────────────────────────────

export async function logExerciseSet(
  sessionId: number, exerciseId: string, exerciseName: string,
  muscleGroup: string, setNumber: number, weight: number,
  reps: number, durationSeconds: number = 0, isPR: boolean = false
): Promise<number> {
  if (Platform.OS === 'web') return Date.now();
  const database = await getDatabase();
  if (!database) return Date.now();
  const result = await database.runAsync(
    `INSERT INTO exercise_logs (session_id, exercise_id, exercise_name, muscle_group,
     set_number, weight, reps, duration_seconds, is_pr)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [sessionId, exerciseId, exerciseName, muscleGroup, setNumber, weight, reps, durationSeconds, isPR ? 1 : 0]
  );
  return result.lastInsertRowId;
}

export async function getExerciseHistory(exerciseId: string, limit: number = 10): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const database = await getDatabase();
  if (!database) return [];
  return database.getAllAsync(
    `SELECT el.*, ws.started_at as session_date
     FROM exercise_logs el JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE el.exercise_id = ? AND ws.completed_at IS NOT NULL
     ORDER BY ws.started_at DESC, el.set_number ASC LIMIT ?`,
    [exerciseId, limit * 10]
  );
}

export async function getExerciseBestSet(exerciseId: string): Promise<any | null> {
  if (Platform.OS === 'web') return null;
  const database = await getDatabase();
  if (!database) return null;
  return database.getFirstAsync(
    `SELECT el.*, ws.started_at as session_date
     FROM exercise_logs el JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE el.exercise_id = ? AND ws.completed_at IS NOT NULL
     ORDER BY (el.weight * el.reps) DESC LIMIT 1`,
    [exerciseId]
  );
}

export async function getLastSessionExerciseLogs(exerciseId: string): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const database = await getDatabase();
  if (!database) return [];
  const lastSession = await database.getFirstAsync<{ session_id: number }>(
    `SELECT el.session_id FROM exercise_logs el
     JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE el.exercise_id = ? AND ws.completed_at IS NOT NULL
     ORDER BY ws.started_at DESC LIMIT 1`,
    [exerciseId]
  );
  if (!lastSession) return [];
  return database.getAllAsync(
    'SELECT * FROM exercise_logs WHERE session_id = ? AND exercise_id = ? ORDER BY set_number',
    [lastSession.session_id, exerciseId]
  );
}

// ─── MUSCLE VOLUME ──────────────────────────────────────

export async function getWeeklyMuscleVolume(startDate: string, endDate: string): Promise<any[]> {
  if (Platform.OS === 'web') return [];
  const database = await getDatabase();
  if (!database) return [];
  return database.getAllAsync(
    `SELECT muscle_group, COUNT(*) as total_sets, SUM(weight * reps) as total_volume
     FROM exercise_logs el JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE date(ws.started_at) BETWEEN ? AND ? AND ws.completed_at IS NOT NULL
     GROUP BY muscle_group`, [startDate, endDate]
  );
}

// ─── PERSONAL RECORDS ───────────────────────────────────

export async function savePersonalRecord(
  exerciseId: string, exerciseName: string, recordType: string,
  value: number, reps: number, sessionId: number
): Promise<void> {
  if (Platform.OS === 'web') return;
  const database = await getDatabase();
  if (!database) return;
  await database.runAsync(
    `INSERT INTO personal_records (exercise_id, exercise_name, record_type, value, reps, date, session_id)
     VALUES (?, ?, ?, ?, ?, date('now'), ?)`,
    [exerciseId, exerciseName, recordType, value, reps, sessionId]
  );
}

// ─── AUTO-PROGRESSION ───────────────────────────────────

export async function getAutoProgressionTarget(
  exerciseId: string
): Promise<{ weight: number; reps: number } | null> {
  if (Platform.OS === 'web') return null;
  const database = await getDatabase();
  if (!database) return null;
  const lastBest = await database.getFirstAsync<{ weight: number; reps: number }>(
    `SELECT el.weight, el.reps FROM exercise_logs el
     JOIN workout_sessions ws ON el.session_id = ws.id
     WHERE el.exercise_id = ? AND ws.completed_at IS NOT NULL
     ORDER BY (el.weight * el.reps) DESC LIMIT 1`,
    [exerciseId]
  );
  if (!lastBest) return null;
  if (lastBest.reps >= 12) {
    return { weight: lastBest.weight + 2.5, reps: lastBest.reps - 2 };
  }
  return { weight: lastBest.weight, reps: lastBest.reps + 1 };
}
