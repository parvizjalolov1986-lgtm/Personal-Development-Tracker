
import React, { useState, useEffect } from 'react';
import { getSpiritualTip } from '../services/geminiService';
import { SparklesIcon } from './icons/Icons';

export const DailyTip: React.FC = () => {
    const [tip, setTip] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTip = async () => {
            try {
                setLoading(true);
                setError(null);
                const fetchedTip = await getSpiritualTip();
                setTip(fetchedTip);
            } catch (err) {
                setError('Failed to load spiritual tip.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTip();
    }, []);

    const LoadingSkeleton = () => (
        <div className="animate-pulse flex flex-col items-center text-center space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        </div>
    );

    return (
        <div className="bg-gradient-to-r from-teal-400 to-cyan-500 text-white rounded-xl shadow-lg p-6 flex items-center space-x-4">
            <div className="flex-shrink-0">
                <SparklesIcon className="w-8 h-8 opacity-80" />
            </div>
            <div className="flex-grow">
                <h3 className="font-bold text-md mb-1">Spiritual Tip of the Day</h3>
                {loading ? (
                    <LoadingSkeleton />
                ) : error ? (
                    <p className="text-sm text-red-100">{error}</p>
                ) : (
                    <p className="text-sm italic">"{tip}"</p>
                )}
            </div>
        </div>
    );
};
