import { NextResponse } from 'next/server';
import Datastore from 'nedb-promises';
import path from 'path';

// Set up the NeDB datastore. It will persist data to a file.
const db = Datastore.create({
  filename: path.join(process.cwd(), 'data', 'sessions.db'),
  autoload: true,
});

/**
 * Handles GET requests to fetch all stored sessions from NeDB.
 */
export async function GET() {
  try {
    const sessions = await db.find({});
    return NextResponse.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json({ message: 'Error reading sessions' }, { status: 500 });
  }
}

/**
 * Handles POST requests to save new session data.
 * It clears the existing data and inserts the new sessions.
 */
export async function POST(request: Request) {
  try {
    const newSessions = await request.json();
    
    // Clear the existing collection before inserting new data
    await db.remove({}, { multi: true });
    
    // Insert the new sessions into the datastore
    await db.insert(newSessions);

    return NextResponse.json({ message: 'Sessions saved successfully' });
  } catch (error) {
    console.error("Error saving sessions:", error);
    return NextResponse.json({ message: 'Error saving sessions' }, { status: 500 });
  }
}

/**
 * Handles DELETE requests to clear all stored session data from NeDB.
 */
export async function DELETE() {
  try {
    // Remove all documents from the collection
    await db.remove({}, { multi: true });
    return NextResponse.json({ message: 'All sessions cleared' });
  } catch (error) {
    console.error("Error clearing sessions:", error);
    return NextResponse.json({ message: 'Error clearing sessions' }, { status: 500 });
  }
}