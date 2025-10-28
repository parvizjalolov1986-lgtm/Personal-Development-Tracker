
import React, { useState } from 'react';
import { SURAH_LIST } from '../constants';

export const QuranReader: React.FC = () => {
    const [selectedSurah, setSelectedSurah] = useState(SURAH_LIST[0]);

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Quran Reader</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">Select a Surah to begin reading.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 max-h-96 overflow-y-auto">
                        <h2 className="text-lg font-semibold mb-2 text-gray-700 dark:text-gray-200 sticky top-0 bg-white dark:bg-gray-800 pb-2">Surahs</h2>
                        <ul>
                            {SURAH_LIST.map(surah => (
                                <li key={surah.number}>
                                    <button
                                        onClick={() => setSelectedSurah(surah)}
                                        className={`w-full text-left p-3 rounded-md transition-colors ${selectedSurah.number === surah.number ? 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                    >
                                        <span className="font-medium">{surah.number}. {surah.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="md:col-span-2">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                        <h2 className="text-xl font-bold text-teal-600 dark:text-teal-400 mb-2">{selectedSurah.name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Number of verses: {selectedSurah.verses}</p>
                        <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                           <p>
                                This is a placeholder for the content of Surah {selectedSurah.name}. 
                                In a full application, the Arabic text and translation would be displayed here.
                           </p>
                           <p>
                                Use this interface to follow along with your personal Quran reading.
                           </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
