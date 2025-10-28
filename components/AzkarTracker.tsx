
import React from 'react';
import type { DailyTrackerState } from '../types';

interface AzkarTrackerProps {
    trackerState: DailyTrackerState;
    setTrackerState: React.Dispatch<React.SetStateAction<DailyTrackerState>>;
}

const Checkbox = ({ id, label, checked, onChange }: { id: string, label: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div className="flex items-center">
        <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="w-5 h-5 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500 dark:focus:ring-teal-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
        <label htmlFor={id} className="ml-3 text-md font-medium text-gray-700 dark:text-gray-300">{label}</label>
    </div>
);

export const AzkarTracker: React.FC<AzkarTrackerProps> = ({ trackerState, setTrackerState }) => {
    const handleAzkarChange = (type: 'morning' | 'evening') => {
        setTrackerState(prevState => ({
            ...prevState,
            azkar: {
                ...prevState.azkar,
                [type]: !prevState.azkar[type]
            }
        }));
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 h-full">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Daily Azkar</h2>
            <div className="space-y-4">
                <Checkbox 
                    id="morning-azkar" 
                    label="Morning Azkar" 
                    checked={trackerState.azkar.morning} 
                    onChange={() => handleAzkarChange('morning')} 
                />
                <Checkbox 
                    id="evening-azkar" 
                    label="Evening Azkar" 
                    checked={trackerState.azkar.evening} 
                    onChange={() => handleAzkarChange('evening')} 
                />
            </div>
        </div>
    );
};
