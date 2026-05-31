export interface SheetsSyncResult {
  id: string;
  url: string;
}

/**
 * Creates a new Google Spreadsheet for tracking RexDevCyber Setup Progress.
 * Automatically initializes it with clean headers.
 */
export async function createProgressSpreadsheet(accessToken: string, title?: string): Promise<SheetsSyncResult> {
  const url = 'https://sheets.googleapis.com/v4/spreadsheets';
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: title || 'RexDevCyber Progress Tracker',
      },
      sheets: [
        {
          properties: {
            title: 'Progress',
            gridProperties: {
              frozenRowCount: 1,
            },
          },
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to create spreadsheet');
  }

  const data = await response.json();
  return {
    id: data.spreadsheetId,
    url: data.spreadsheetUrl,
  };
}

/**
 * Syncs the current list of items and their completion state directly to rows of the sheet.
 */
export async function syncProgressToSpreadsheet(
  accessToken: string,
  spreadsheetId: string,
  completedItems: string[],
  checklistItems: Array<{ id: string; textTh: string; textEn: string; category: string }>
): Promise<void> {
  const range = 'Progress!A1:E10'; // 9 items + header = 10 rows
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?valueInputOption=USER_ENTERED`;

  const rows = [
    ['Task ID', 'Task Title (TH)', 'Task Title (EN)', 'Completed (Yes/No)', 'Last Synced (UTC)'],
    ...checklistItems.map((item) => {
      const isCompleted = completedItems.includes(item.id);
      return [
        item.id,
        item.textTh,
        item.textEn,
        isCompleted ? 'Yes' : 'No',
        new Date().toISOString(),
      ];
    }),
  ];

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      range,
      majorDimension: 'ROWS',
      values: rows,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to sync to spreadsheet');
  }
}

/**
 * Pulls checklist progress from a spreadsheet.
 * Matches rows with Yes to restore the corresponding completed items IDs.
 */
export async function pullProgressFromSpreadsheet(
  accessToken: string,
  spreadsheetId: string
): Promise<string[]> {
  const range = 'Progress!A2:E11'; // Scan rows containing ID and Completed column
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || 'Failed to pull from spreadsheet');
  }

  const data = await response.json();
  const rows = data.values || [];

  const completedIds: string[] = [];
  for (const row of rows) {
    const id = row[0];
    const completedVal = row[3];
    if (id && completedVal === 'Yes') {
      completedIds.push(id.trim());
    }
  }

  return completedIds;
}
