
import React from 'react';
import type { DailyTrackerState } from '../types';

interface PrayerTrackerProps {
    trackerState: DailyTrackerState;
    setTrackerState: React.Dispatch<React.SetStateAction<DailyTrackerState>>;
}

export const PrayerTracker: React.FC<PrayerTrackerProps> = ({ trackerState, setTrackerState }) => {
    const handlePrayerToggle = (prayerName: string) => {
        setTrackerState(prevState => ({
            ...prevState,
            prayers: prevState.prayers.map(prayer =>
                prayer.name === prayerName ? { ...prayer, completed: !prayer.completed } : prayer
            )
        }));
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Salah Tracker</h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {trackerState.prayers.map(prayer => (
                    <button
                        key={prayer.name}
                        onClick={() => handlePrayerToggle(prayer.name)}
                        className={`p-4 rounded-lg text-center transition-all duration-200 ease-in-out transform hover:scale-105
                            ${prayer.completed
                                ? 'bg-teal-500 text-white shadow-lg'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                            }`}
                    >
                        <span className="font-medium text-sm">{prayer.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
