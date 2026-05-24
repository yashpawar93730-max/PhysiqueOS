// PhysiqueOS — SQLite Database Schema
// Offline-first, scalable, performance-intelligence ready

export const DATABASE_NAME = 'physiqueos.db';

export const CREATE_TABLES_SQL = `
  -- Workout Sessions (completed workouts)
  CREATE TABLE IF NOT EXISTS workout_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workout_template_id TEXT NOT NULL,
    workout_name TEXT NOT NULL,
    started_at TEXT NOT NULL,
    completed_at TEXT,
    duration_minutes INTEGER DEFAULT 0,
    total_volume REAL DEFAULT 0,
    total_sets_completed INTEGER DEFAULT 0,
    total_sets_target INTEGER DEFAULT 0,
    notes TEXT,
    mood_rating INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Exercise Logs (individual set performance)
  CREATE TABLE IF NOT EXISTS exercise_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    exercise_id TEXT NOT NULL,
    exercise_name TEXT NOT NULL,
    muscle_group TEXT NOT NULL,
    set_number INTEGER NOT NULL,
    weight REAL DEFAULT 0,
    reps INTEGER DEFAULT 0,
    duration_seconds INTEGER DEFAULT 0,
    is_pr INTEGER DEFAULT 0,
    rpe REAL DEFAULT 0,
    notes TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (session_id) REFERENCES workout_sessions(id)
  );

  -- Body Metrics (weight, measurements)
  CREATE TABLE IF NOT EXISTS body_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL UNIQUE,
    weight REAL,
    waist REAL,
    chest REAL,
    arms REAL,
    shoulders REAL,
    hips REAL,
    thighs REAL,
    body_fat_estimate REAL,
    notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Water Logs (daily hydration)
  CREATE TABLE IF NOT EXISTS water_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    amount_ml INTEGER NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Supplement Logs (daily supplement tracking)
  CREATE TABLE IF NOT EXISTS supplement_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    supplement_id TEXT NOT NULL,
    supplement_name TEXT NOT NULL,
    taken INTEGER DEFAULT 0,
    time_taken TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Progress Photos
  CREATE TABLE IF NOT EXISTS progress_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    photo_uri TEXT NOT NULL,
    photo_type TEXT DEFAULT 'front',
    notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Recovery Logs (sleep, soreness, energy)
  CREATE TABLE IF NOT EXISTS recovery_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL UNIQUE,
    sleep_hours REAL DEFAULT 0,
    sleep_quality INTEGER DEFAULT 5,
    soreness_level INTEGER DEFAULT 5,
    energy_level INTEGER DEFAULT 5,
    stress_level INTEGER DEFAULT 5,
    recovery_score INTEGER DEFAULT 0,
    notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Personal Records
  CREATE TABLE IF NOT EXISTS personal_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exercise_id TEXT NOT NULL,
    exercise_name TEXT NOT NULL,
    record_type TEXT NOT NULL,
    value REAL NOT NULL,
    reps INTEGER,
    date TEXT NOT NULL,
    session_id INTEGER,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (session_id) REFERENCES workout_sessions(id)
  );

  -- User Settings
  CREATE TABLE IF NOT EXISTS user_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT DEFAULT (datetime('now'))
  );

  -- Cardio Logs
  CREATE TABLE IF NOT EXISTS cardio_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    type TEXT NOT NULL,
    duration_minutes INTEGER DEFAULT 0,
    steps INTEGER DEFAULT 0,
    calories_burned INTEGER DEFAULT 0,
    notes TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  -- Create Indices for performance
  CREATE INDEX IF NOT EXISTS idx_exercise_logs_session ON exercise_logs(session_id);
  CREATE INDEX IF NOT EXISTS idx_exercise_logs_exercise ON exercise_logs(exercise_id);
  CREATE INDEX IF NOT EXISTS idx_workout_sessions_date ON workout_sessions(started_at);
  CREATE INDEX IF NOT EXISTS idx_water_logs_date ON water_logs(date);
  CREATE INDEX IF NOT EXISTS idx_supplement_logs_date ON supplement_logs(date);
  CREATE INDEX IF NOT EXISTS idx_body_metrics_date ON body_metrics(date);
  CREATE INDEX IF NOT EXISTS idx_recovery_logs_date ON recovery_logs(date);
  CREATE INDEX IF NOT EXISTS idx_personal_records_exercise ON personal_records(exercise_id);
`;

// Default user settings
export const DEFAULT_SETTINGS = {
  onboarding_completed: 'false',
  daily_water_goal: '3000',
  daily_protein_goal: '150',
  daily_calories_goal: '2200',
  daily_steps_goal: '10000',
  workout_reminder_time: '17:00',
  water_reminder_enabled: 'true',
  supplement_reminder_enabled: 'true',
  theme: 'dark',
  units: 'metric',
  rest_timer_default: '90',
  username: '',
  goal: 'recomposition',
  start_date: new Date().toISOString().split('T')[0],
};
