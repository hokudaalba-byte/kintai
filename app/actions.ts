'use server';

import { getGoogleSheetsClient } from '@/lib/google-sheets';

const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const SHEET_NAME = 'data';

type AttendanceType = 'clock-in' | 'clock-out' | 'break-start' | 'break-end';

export async function logAttendance(type: AttendanceType) {
    if (!SPREADSHEET_ID) {
        throw new Error('SPREADSHEET_ID is not defined');
    }

    const sheets = await getGoogleSheetsClient();

    // Get current time in JST
    const now = new Date();
    const dateStr = now.toLocaleDateString('ja-JP', {
        timeZone: 'Asia/Tokyo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).replace(/\//g, '/'); // Ensure format yyyy/MM/dd

    const timeStr = now.toLocaleTimeString('ja-JP', {
        timeZone: 'Asia/Tokyo',
        hour: 'numeric',
        minute: '2-digit',
        hour12: false
    });

    try {
        // 1. Search for today's date in Column A
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: SPREADSHEET_ID,
            range: `${SHEET_NAME}!A:A`,
        });

        const rows = response.data.values || [];
        const rowIndex = rows.findIndex(row => row[0] === dateStr);

        let targetColumn = '';
        switch (type) {
            case 'clock-in': targetColumn = 'B'; break;
            case 'clock-out': targetColumn = 'C'; break;
            case 'break-start': targetColumn = 'D'; break;
            case 'break-end': targetColumn = 'E'; break;
        }

        if (rowIndex !== -1) {
            // Row exists, update specific cell
            // Row index is 0-based from the response array.
            // Sheet row number is rowIndex + 1.
            const range = `${SHEET_NAME}!${targetColumn}${rowIndex + 1}`;

            await sheets.spreadsheets.values.update({
                spreadsheetId: SPREADSHEET_ID,
                range,
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [[timeStr]],
                },
            });
        } else {
            // Row does not exist, append new row
            // We need to construct the row based on the type.
            // Columns: A=Date, B=In, C=Out, D=BreakStart, E=BreakEnd
            const newRow = [dateStr, '', '', '', ''];

            switch (type) {
                case 'clock-in': newRow[1] = timeStr; break;
                case 'clock-out': newRow[2] = timeStr; break;
                case 'break-start': newRow[3] = timeStr; break;
                case 'break-end': newRow[4] = timeStr; break;
            }

            await sheets.spreadsheets.values.append({
                spreadsheetId: SPREADSHEET_ID,
                range: `${SHEET_NAME}!A:E`,
                valueInputOption: 'USER_ENTERED',
                insertDataOption: 'INSERT_ROWS',
                requestBody: {
                    values: [newRow],
                },
            });
        }

        return { success: true, message: `Logged ${type} at ${timeStr}` };
    } catch (error) {
        console.error('Error logging attendance:', error);
        return { success: false, message: 'Failed to log attendance' };
    }
}
