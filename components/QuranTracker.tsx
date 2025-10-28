
import React, { useState, useEffect } from 'react';
import type { DailyTrackerState } from '../types';

interface QuranTrackerProps {
    trackerState: DailyTrackerState;
    setTrackerState: React.Dispatch<React.SetStateAction<DailyTrackerState>>;
}

export const QuranTracker: React.FC<QuranTrackerProps> = ({ trackerState, setTrackerState }) => {
    const [pages, setPages] = useState(trackerState.quranPages.toString());

    useEffect(() => {
        setPages(trackerState.quranPages.toString());
    }, [trackerState.quranPages]);

    const handlePagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setPages(value);
        const numValue = parseInt(value, 10);
        if (!isNaN(numValue) && numValue >= 0) {
            setTrackerState(prevState => ({ ...prevState, quranPages: numValue }));
        } else if (value === '') {
            setTrackerState(prevState => ({ ...prevState, quranPages: 0 }));
        }
    };
    
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Quran Reading</h2>
            <div className="flex items-center space-x-4">
                <label htmlFor="quran-pages" className="text-sm font-medium text-gray-500 dark:text-gray-400">Pages Read Today:</label>
                <input
                    id="quran-pages"
                    type="number"
                    value={pages}
                    onChange={handlePagesChange}
                    className="w-24 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500"
                    min="0"
                />
            </div>
        </div>
    );
};
