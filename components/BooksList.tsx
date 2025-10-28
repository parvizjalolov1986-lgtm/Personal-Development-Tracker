
import React from 'react';
import { RECOMMENDED_BOOKS } from '../constants';

export const BooksList: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Recommended Books</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">Expand your knowledge with these selections.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
                {RECOMMENDED_BOOKS.map(book => (
                    <div key={book.title} className="group flex flex-col items-center text-center">
                        <div className="w-full aspect-[3/4] rounded-lg overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                             <img src={book.coverUrl} alt={`Cover of ${book.title}`} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="mt-3 font-semibold text-sm text-gray-800 dark:text-gray-200">{book.title}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{book.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
