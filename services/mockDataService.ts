import { ResultType } from '../types';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1HkkXPjVP_7jZP7nsDyKZ38I-9BM0oLXPlvS_yzmjsLA/export?format=csv&gid=0';

/**
 * Fetches and parses the result data from the Google Sheet.
 * @returns A promise that resolves to an array of ResultType.
 */
export const fetchSheetData = async (): Promise<ResultType[]> => {
  try {
    // Add a cache-busting parameter to prevent browser from serving stale data
    const response = await fetch(`${SHEET_URL}&_=${new Date().getTime()}`);
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    const csvText = await response.text();
    
    // Split into rows and skip the header row
    const rows = csvText.trim().split('\n').slice(1);

    const results: ResultType[] = rows
      .map(row => {
        const columns = row.split(',');
        // Column B is the second column (index 1)
        const value = columns[1]?.trim().toUpperCase();
        if (value === 'TÀI') {
          return ResultType.Tai;
        } else if (value === 'XỈU') {
          return ResultType.Xiu;
        }
        return null; // Return null for invalid or empty values
      })
      .filter((result): result is ResultType => result !== null); // Filter out nulls

    return results;
  } catch (error) {
    console.error("Failed to fetch or parse sheet data:", error);
    return []; // Return an empty array on error to avoid crashing the app
  }
};
