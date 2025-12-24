/**
 * Database Service - SQLite integration for PillPal app
 * 
 * Features:
 * - SQLite database management with expo-sqlite
 * - Medications, Appointments, and Activity tables
 * - CRUD operations for all data types
 * - Error handling with user-friendly messages
 * - Data migration and initialization
 */

import * as SQLite from 'expo-sqlite';

// Database instance
let db: SQLite.SQLiteDatabase | null = null;

// Types for database operations
export interface MedicationDB {
  id: number;
  name: string;
  type: string;
  dosage: string;
  times: string; // JSON string for multiple times per day
  meal_option: string;
  refill_quantity: number | null;
  notification_enabled: number; // 0/1
  reminder_sound: string | null;
  status: string;
  created_at: string;
}

export interface AppointmentDB {
  id: number;
  name: string;
  date: string;
  time: string;
  notification_enabled: number; // 0/1
  reminder_sound: string | null;
  status: string;
  created_at: string;
}

export interface ActivityDB {
  id: number;
  type: string;
  name: string;
  status: string;
  time: string;
  created_at: string;
}

// Initialize database
export async function initDB(): Promise<void> {
  try {
    db = await SQLite.openDatabaseAsync('pillpal.db');
    
    // Create tables
    await createTables();
    
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw new Error('Failed to initialize database');
  }
}

// Create database tables
async function createTables(): Promise<void> {
  if (!db) {
    throw new Error('Database not initialized');
  }

  try {
    // Create Medications table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS medications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        dosage TEXT NOT NULL,
        times TEXT NOT NULL,
        meal_option TEXT NOT NULL,
        refill_quantity INTEGER,
        notification_enabled INTEGER NOT NULL DEFAULT 1,
        reminder_sound TEXT,
        status TEXT NOT NULL DEFAULT 'Upcoming',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create Appointments table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        notification_enabled INTEGER NOT NULL DEFAULT 1,
        reminder_sound TEXT,
        status TEXT NOT NULL DEFAULT 'Upcoming',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create Activity table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS activity (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        name TEXT NOT NULL,
        status TEXT NOT NULL,
        time TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('✅ Database tables created successfully');
  } catch (error) {
    console.error('❌ Failed to create tables:', error);
    throw new Error('Failed to create database tables');
  }
}

// Get database instance
function getDB(): SQLite.SQLiteDatabase {
  if (!db) {
    throw new Error('Database not initialized. Call initDB() first.');
  }
  return db;
}

// Medication operations
export async function addMedication(medication: Omit<MedicationDB, 'id' | 'created_at'>): Promise<number> {
  try {
    const database = getDB();
    
    const result = await database.runAsync(
      `INSERT INTO medications (name, type, dosage, times, meal_option, refill_quantity, notification_enabled, reminder_sound, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        medication.name,
        medication.type,
        medication.dosage,
        medication.times,
        medication.meal_option,
        medication.refill_quantity,
        medication.notification_enabled,
        medication.reminder_sound,
        medication.status
      ]
    );
    
    console.log(`✅ Medication added with ID: ${result.lastInsertRowId}`);
    return result.lastInsertRowId as number;
  } catch (error) {
    console.error('❌ Failed to add medication:', error);
    throw new Error('Failed to add medication');
  }
}

export async function getMedicationsByDate(date: string): Promise<MedicationDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM medications WHERE date(created_at) = ? ORDER BY created_at DESC`,
      [date]
    );
    
    return result as MedicationDB[];
  } catch (error) {
    console.error('❌ Failed to get medications by date:', error);
    throw new Error('Failed to get medications');
  }
}

export async function getAllMedications(): Promise<MedicationDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM medications ORDER BY created_at DESC`
    );
    
    return result as MedicationDB[];
  } catch (error) {
    console.error('❌ Failed to get all medications:', error);
    throw new Error('Failed to get medications');
  }
}

export async function updateMedication(id: number, medication: Partial<MedicationDB>): Promise<void> {
  try {
    const database = getDB();
    
    const fields = Object.keys(medication).filter(key => key !== 'id' && key !== 'created_at');
    const values = fields.map(field => medication[field as keyof MedicationDB]);
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    
    await database.runAsync(
      `UPDATE medications SET ${setClause} WHERE id = ?`,
      [...values, id]
    );
    
    console.log(`✅ Medication updated with ID: ${id}`);
  } catch (error) {
    console.error('❌ Failed to update medication:', error);
    throw new Error('Failed to update medication');
  }
}

export async function deleteMedication(id: number): Promise<void> {
  try {
    const database = getDB();
    
    await database.runAsync(
      `DELETE FROM medications WHERE id = ?`,
      [id]
    );
    
    console.log(`✅ Medication deleted with ID: ${id}`);
  } catch (error) {
    console.error('❌ Failed to delete medication:', error);
    throw new Error('Failed to delete medication');
  }
}

// Appointment operations
export async function addAppointment(appointment: Omit<AppointmentDB, 'id' | 'created_at'>): Promise<number> {
  try {
    const database = getDB();
    
    const result = await database.runAsync(
      `INSERT INTO appointments (name, date, time, notification_enabled, reminder_sound, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        appointment.name,
        appointment.date,
        appointment.time,
        appointment.notification_enabled,
        appointment.reminder_sound,
        appointment.status
      ]
    );
    
    console.log(`✅ Appointment added with ID: ${result.lastInsertRowId}`);
    return result.lastInsertRowId as number;
  } catch (error) {
    console.error('❌ Failed to add appointment:', error);
    throw new Error('Failed to add appointment');
  }
}

export async function getAppointmentsByDate(date: string): Promise<AppointmentDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM appointments WHERE date = ? ORDER BY time ASC`,
      [date]
    );
    
    return result as AppointmentDB[];
  } catch (error) {
    console.error('❌ Failed to get appointments by date:', error);
    throw new Error('Failed to get appointments');
  }
}

export async function getAllAppointments(): Promise<AppointmentDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM appointments ORDER BY date ASC, time ASC`
    );
    
    return result as AppointmentDB[];
  } catch (error) {
    console.error('❌ Failed to get all appointments:', error);
    throw new Error('Failed to get appointments');
  }
}

export async function updateAppointment(id: number, appointment: Partial<AppointmentDB>): Promise<void> {
  try {
    const database = getDB();
    
    const fields = Object.keys(appointment).filter(key => key !== 'id' && key !== 'created_at');
    const values = fields.map(field => appointment[field as keyof AppointmentDB]);
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    
    await database.runAsync(
      `UPDATE appointments SET ${setClause} WHERE id = ?`,
      [...values, id]
    );
    
    console.log(`✅ Appointment updated with ID: ${id}`);
  } catch (error) {
    console.error('❌ Failed to update appointment:', error);
    throw new Error('Failed to update appointment');
  }
}

export async function deleteAppointment(id: number): Promise<void> {
  try {
    const database = getDB();
    
    await database.runAsync(
      `DELETE FROM appointments WHERE id = ?`,
      [id]
    );
    
    console.log(`✅ Appointment deleted with ID: ${id}`);
  } catch (error) {
    console.error('❌ Failed to delete appointment:', error);
    throw new Error('Failed to delete appointment');
  }
}

// Activity operations
export async function logActivity(activity: Omit<ActivityDB, 'id' | 'created_at'>): Promise<number> {
  try {
    const database = getDB();
    
    const result = await database.runAsync(
      `INSERT INTO activity (type, name, status, time)
       VALUES (?, ?, ?, ?)`,
      [
        activity.type,
        activity.name,
        activity.status,
        activity.time
      ]
    );
    
    console.log(`✅ Activity logged with ID: ${result.lastInsertRowId}`);
    return result.lastInsertRowId as number;
  } catch (error) {
    console.error('❌ Failed to log activity:', error);
    throw new Error('Failed to log activity');
  }
}

export async function getAllActivity(): Promise<ActivityDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM activity ORDER BY created_at DESC`
    );
    
    return result as ActivityDB[];
  } catch (error) {
    console.error('❌ Failed to get all activity:', error);
    throw new Error('Failed to get activity');
  }
}

export async function getActivityByType(type: string): Promise<ActivityDB[]> {
  try {
    const database = getDB();
    
    const result = await database.getAllAsync(
      `SELECT * FROM activity WHERE type = ? ORDER BY created_at DESC`,
      [type]
    );
    
    return result as ActivityDB[];
  } catch (error) {
    console.error('❌ Failed to get activity by type:', error);
    throw new Error('Failed to get activity');
  }
}

export async function deleteActivity(id: number): Promise<void> {
  try {
    const database = getDB();
    
    await database.runAsync(
      `DELETE FROM activity WHERE id = ?`,
      [id]
    );
    
    console.log(`✅ Activity deleted with ID: ${id}`);
  } catch (error) {
    console.error('❌ Failed to delete activity:', error);
    throw new Error('Failed to delete activity');
  }
}

export async function clearAllActivity(): Promise<void> {
  try {
    const database = getDB();
    
    await database.runAsync(`DELETE FROM activity`);
    
    console.log('✅ All activity cleared');
  } catch (error) {
    console.error('❌ Failed to clear all activity:', error);
    throw new Error('Failed to clear activity');
  }
}

// Utility functions
export async function clearAllData(): Promise<void> {
  try {
    const database = getDB();
    
    await database.runAsync(`DELETE FROM medications`);
    await database.runAsync(`DELETE FROM appointments`);
    await database.runAsync(`DELETE FROM activity`);
    
    console.log('✅ All data cleared');
  } catch (error) {
    console.error('❌ Failed to clear all data:', error);
    throw new Error('Failed to clear all data');
  }
}

export async function getDatabaseStats(): Promise<{
  medications: number;
  appointments: number;
  activities: number;
}> {
  try {
    const database = getDB();
    
    const [medicationsResult, appointmentsResult, activitiesResult] = await Promise.all([
      database.getFirstAsync(`SELECT COUNT(*) as count FROM medications`),
      database.getFirstAsync(`SELECT COUNT(*) as count FROM appointments`),
      database.getFirstAsync(`SELECT COUNT(*) as count FROM activity`)
    ]);
    
    return {
      medications: (medicationsResult as any)?.count || 0,
      appointments: (appointmentsResult as any)?.count || 0,
      activities: (activitiesResult as any)?.count || 0,
    };
  } catch (error) {
    console.error('❌ Failed to get database stats:', error);
    throw new Error('Failed to get database statistics');
  }
}

// Data migration from AsyncStorage to SQLite
export async function migrateFromAsyncStorage(
  medications: any[],
  appointments: any[],
  activities: any[]
): Promise<void> {
  try {
    console.log('🔄 Starting data migration from AsyncStorage to SQLite...');
    
    // Migrate medications
    for (const med of medications) {
      await addMedication({
        name: med.name,
        type: med.type,
        dosage: med.dosage,
        times: JSON.stringify(med.times || []),
        meal_option: med.mealOption || 'Never mind',
        refill_quantity: med.totalQuantity || null,
        notification_enabled: med.notificationsEnabled ? 1 : 0,
        reminder_sound: med.soundKey || null,
        status: 'Upcoming'
      });
    }
    
    // Migrate appointments
    for (const apt of appointments) {
      const dateTime = new Date(apt.dateTime);
      await addAppointment({
        name: apt.title,
        date: dateTime.toISOString().split('T')[0],
        time: dateTime.toTimeString().slice(0, 5),
        notification_enabled: apt.notificationsEnabled ? 1 : 0,
        reminder_sound: apt.soundKey || null,
        status: apt.status === 'upcoming' ? 'Upcoming' : apt.status === 'completed' ? 'Completed' : 'Missed'
      });
    }
    
    // Migrate activities
    for (const activity of activities) {
      await logActivity({
        type: activity.type,
        name: activity.name,
        status: activity.status === 'upcoming' ? 'Upcoming' : activity.status === 'completed' ? 'Completed' : 'Missed',
        time: activity.time
      });
    }
    
    console.log('✅ Data migration completed successfully');
  } catch (error) {
    console.error('❌ Failed to migrate data:', error);
    throw new Error('Failed to migrate data from AsyncStorage');
  }
}
