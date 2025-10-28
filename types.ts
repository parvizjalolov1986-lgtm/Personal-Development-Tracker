export interface TrackableItem {
  id: string;
  name: string;
  type: 'numeric' | 'binary'; // 'numeric' for pages, 'binary' for yes/no tasks
}

export interface Category {
  id: string;
  name: string;
  items: TrackableItem[];
}

// Stored data for a single day
export interface DailyData {
    // key is categoryId
    [categoryId: string]: {
        // key is itemId
        [itemId: string]: number;
    }
}

// The entire database of logs
export interface LogData {
    // key is date string 'YYYY-MM-DD'
    [date: string]: DailyData;
}

// FIX: Added DailyTrackerState for unused components to resolve compile errors.
export interface DailyTrackerState {
  prayers: { name: string; completed: boolean }[];
  quranPages: number;
  azkar: {
    morning: boolean;
    evening: boolean;
  };
}

// FIX: Added Zikr type for AzkarView component.
export interface Zikr {
  arabic: string;
  transliteration: string;
  translation: string;
}
