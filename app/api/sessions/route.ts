import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

// Define the path to the file where sessions will be stored
const dataFilePath = path.join(process.cwd(), 'data', 'sessions.json');

// Ensure the data directory exists
async function ensureDirectoryExists() {
  try {
    await fs.mkdir(path.dirname(dataFilePath), { recursive: true });
  } catch (error) {
    console.error("Error creating directory:", error);
  }
}

// Helper function to read session data from the file
async function readData() {
  try {
    await ensureDirectoryExists();
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, return an empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error("Error reading data file:", error);
    throw error;
  }
}

// Helper function to write session data to the file
async function writeData(data: any) {
  try {
    await ensureDirectoryExists();
    await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error("Error writing data file:", error);
  }
}

/**
 * Handles GET requests to fetch all stored sessions.
 */
export async function GET() {
  try {
    const sessions = await readData();
    return NextResponse.json(sessions);
  } catch (error) {
    return NextResponse.json({ message: 'Error reading sessions' }, { status: 500 });
  }
}

/**
 * Handles POST requests to save new session data.
 * This will overwrite any existing data.
 */
export async function POST(request: Request) {
  try {
    const newSessions = await request.json();
    await writeData(newSessions);
    return NextResponse.json({ message: 'Sessions saved successfully' });
  } catch (error) {
    return NextResponse.json({ message: 'Error saving sessions' }, { status: 500 });
  }
}

/**
 * Handles DELETE requests to clear all stored session data.
 */
export async function DELETE() {
  try {
    await writeData([]); // Overwrite with an empty array
    return NextResponse.json({ message: 'All sessions cleared' });
  } catch (error) {
    return NextResponse.json({ message: 'Error clearing sessions' }, { status: 500 });
  }
}