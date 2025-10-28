import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TrackerDashboard } from './components/TrackerDashboard';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import type { Category, LogData } from './types';
import { INITIAL_CATEGORIES } from './constants';

const App: React.FC = () => {
    const [view, setView] = useState('tracker');

    const getTodayString = () => new Date().toISOString().split('T')[0];

    const [selectedDate, setSelectedDate] = useState<string>(getTodayString);

    const loadFromLocalStorage = <T,>(key: string, defaultValue: T): T => {
        try {
            const saved = localStorage.getItem(key);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (error) {
            console.error(`Failed to parse ${key} from localStorage`, error);
        }
        return defaultValue;
    };

    const [categories, setCategories] = useState<Category[]>(() => 
        loadFromLocalStorage<Category[]>('deenTrackerCategories', INITIAL_CATEGORIES)
    );
    
    const [logData, setLogData] = useState<LogData>(() =>
        loadFromLocalStorage<LogData>('deenTrackerLogData', {})
    );

    useEffect(() => {
        localStorage.setItem('deenTrackerCategories', JSON.stringify(categories));
    }, [categories]);

    useEffect(() => {
        localStorage.setItem('deenTrackerLogData', JSON.stringify(logData));
    }, [logData]);

    const renderView = () => {
        switch (view) {
            case 'reports':
                return <Reports logData={logData} categories={categories} />;
            case 'settings':
                return <Settings categories={categories} setCategories={setCategories} />;
            case 'tracker':
            default:
                return (
                    <TrackerDashboard 
                        categories={categories}
                        logData={logData}
                        setLogData={setLogData}
                        selectedDate={selectedDate}
                        setSelectedDate={setSelectedDate}
                    />
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <Header currentView={view} setView={setView} />
            <main className="pb-24 md:pb-4 pt-4 md:pt-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

export default App;
