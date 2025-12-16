import { google } from 'googleapis';
import path from 'path';

export async function getGoogleSheetsClient() {
  // 1. Try environment variable first (for Vercel)
  const envCredentials = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  if (envCredentials) {
    try {
      const credentials = JSON.parse(envCredentials);
      const auth = new google.auth.GoogleAuth({
        credentials, // Pass parsed object directly
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });
      return google.sheets({ version: 'v4', auth });
    } catch (e) {
      console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY', e);
      // Fallback or throw? Better to throw if env var exists but is invalid to avoid confusion.
      throw new Error('Invalid GOOGLE_SERVICE_ACCOUNT_KEY format');
    }
  }

  // 2. Fallback to file (for local dev)
  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(process.cwd(), 'credentials.json'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
}
