import React, { useState, useEffect } from 'react';
import type { Category, LogData, DailyData } from '../types';

interface TrackerDashboardProps {
    categories: Category[];
    logData: LogData;
    setLogData: React.Dispatch<React.SetStateAction<LogData>>;
    selectedDate: string;
    setSelectedDate: React.Dispatch<React.SetStateAction<string>>;
}

export const TrackerDashboard: React.FC<TrackerDashboardProps> = ({ 
    categories, 
    logData, 
    setLogData, 
    selectedDate, 
    setSelectedDate 
}) => {
    const [dailyEntries, setDailyEntries] = useState<DailyData[string] | null>(null);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        // When date changes, load that date's data into a temporary state for editing
        setDailyEntries(logData[selectedDate] || {});
        setIsSaved(false); // Reset save status on date change
    }, [selectedDate, logData]);

    const handleDataChange = (categoryId: string, itemId: string, value: number) => {
        setDailyEntries(prevEntries => {
            const newEntries = JSON.parse(JSON.stringify(prevEntries || {}));
            if (!newEntries[categoryId]) {
                newEntries[categoryId] = {};
            }
            newEntries[categoryId][itemId] = value;
            return newEntries;
        });
        setIsSaved(false); // New change means it's not saved
    };

    const handleSave = () => {
        setLogData(prevData => ({
            ...prevData,
            [selectedDate]: dailyEntries || {}
        }));
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2500); // Hide message after 2.5s
    };

    const getValue = (categoryId: string, itemId: string): number => {
        return dailyEntries?.[categoryId]?.[itemId] || 0;
    };

    const today = new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Daily Tracker</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">{today}</p>
            </div>

            <div className="flex justify-center">
                <div className="relative">
                    <label htmlFor="date-picker" className="sr-only">Select Date</label>
                    <input
                        id="date-picker"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                    />
                </div>
            </div>

            {categories.length === 0 && (
                <div className="text-center py-10 px-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold">No Categories Found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Go to the Settings page to add your first category and start tracking!</p>
                </div>
            )}

            {categories.map(category => (
                <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">{category.name}</h2>
                    <div className="space-y-4">
                        {category.items.map(item => {
                            const currentValue = getValue(category.id, item.id);
                            if (item.type === 'binary') {
                                return (
                                    <div key={item.id} className="flex items-center justify-between">
                                        <label htmlFor={`${item.id}-${selectedDate}`} className="text-md font-medium text-gray-700 dark:text-gray-300">{item.name}</label>
                                        <button
                                            id={`${item.id}-${selectedDate}`}
                                            onClick={() => handleDataChange(category.id, item.id, currentValue === 1 ? 0 : 1)}
                                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                                currentValue === 1 
                                                ? 'bg-teal-500 text-white'
                                                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                                            }`}
                                        >
                                            {currentValue === 1 ? 'Completed' : 'Mark Done'}
                                        </button>
                                    </div>
                                )
                            }
                            return (
                                <div key={item.id} className="flex items-center justify-between">
                                    <label htmlFor={`${item.id}-${selectedDate}`} className="text-md font-medium text-gray-700 dark:text-gray-300">{item.name}</label>
                                    <input
                                        id={`${item.id}-${selectedDate}`}
                                        type="number"
                                        value={currentValue}
                                        onChange={(e) => handleDataChange(category.id, item.id, parseInt(e.target.value, 10) || 0)}
                                        className="w-24 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-teal-500 focus:border-teal-500"
                                        min="0"
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>
            ))}
            {categories.length > 0 && (
                <div className="mt-6 flex justify-center items-center">
                    <button
                        onClick={handleSave}
                        className="px-6 py-3 bg-teal-500 text-white font-semibold rounded-lg shadow-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 dark:focus:ring-offset-gray-900 transition-colors"
                    >
                       Save Day
                    </button>
                    {isSaved && <span className="ml-4 text-green-600 dark:text-green-400 font-medium">Saved!</span>}
                </div>
            )}
        </div>
    );
};