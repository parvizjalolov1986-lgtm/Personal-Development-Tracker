import React, { useState } from 'react';
import type { Category, TrackableItem } from '../types';
import { PlusIcon, TrashIcon, PencilIcon, CheckIcon, XIcon } from './icons/Icons';

interface SettingsProps {
    categories: Category[];
    setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
}

export const Settings: React.FC<SettingsProps> = ({ categories, setCategories }) => {
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
    const [editingItemId, setEditingItemId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState('');
    const [editItemValue, setEditItemValue] = useState<Partial<TrackableItem>>({});
    const [newCategoryName, setNewCategoryName] = useState('');
    const [newItemForms, setNewItemForms] = useState<{ [categoryId: string]: Partial<TrackableItem> }>({});

    // --- Category Handlers ---
    const handleAddCategory = () => {
        if (newCategoryName.trim() === '') return;
        const newCategory: Category = {
            id: `c${Date.now()}`,
            name: newCategoryName.trim(),
            items: [],
        };
        setCategories([...categories, newCategory]);
        setNewCategoryName('');
    };

    const handleDeleteCategory = (categoryId: string) => {
        if (window.confirm('Are you sure you want to delete this category and all its items?')) {
            setCategories(categories.filter(c => c.id !== categoryId));
        }
    };

    const handleEditCategory = (category: Category) => {
        setEditingCategoryId(category.id);
        setEditValue(category.name);
    };

    const handleSaveCategory = (categoryId: string) => {
        setCategories(categories.map(c => c.id === categoryId ? { ...c, name: editValue.trim() } : c));
        setEditingCategoryId(null);
        setEditValue('');
    };

    // --- Item Handlers ---
    const handleAddItem = (categoryId: string) => {
        const newItemData = newItemForms[categoryId];
        if (!newItemData || !newItemData.name?.trim()) return;
        const newItem: TrackableItem = {
            id: `i${Date.now()}`,
            name: newItemData.name.trim(),
            type: newItemData.type || 'binary',
        };
        setCategories(categories.map(c => c.id === categoryId ? { ...c, items: [...c.items, newItem] } : c));
        setNewItemForms(prev => ({...prev, [categoryId]: { name: '', type: 'binary' }}));
    };
    
    const handleDeleteItem = (categoryId: string, itemId: string) => {
        setCategories(categories.map(c => 
            c.id === categoryId ? { ...c, items: c.items.filter(i => i.id !== itemId) } : c
        ));
    };
    
    const handleEditItem = (item: TrackableItem) => {
        setEditingItemId(item.id);
        setEditItemValue({ name: item.name, type: item.type });
    };

    const handleSaveItem = (categoryId: string, itemId:string) => {
        if(!editItemValue.name?.trim()) return;
        setCategories(categories.map(c => 
            c.id === categoryId ? { ...c, items: c.items.map(i => i.id === itemId ? { ...i, name: editItemValue.name!.trim(), type: editItemValue.type! } : i) } : c
        ));
        setEditingItemId(null);
        setEditItemValue({});
    }

    return (
        <div className="space-y-6">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">Manage your tracking categories.</p>
            </div>

            {categories.map(category => (
                <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                    <div className="flex justify-between items-center mb-4">
                        {editingCategoryId === category.id ? (
                            <input type="text" value={editValue} onChange={e => setEditValue(e.target.value)} className="text-lg font-semibold bg-gray-100 dark:bg-gray-700 p-1 rounded-md" autoFocus/>
                        ) : (
                            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">{category.name}</h2>
                        )}
                        <div className="flex items-center space-x-2">
                           {editingCategoryId === category.id ? (
                                <>
                                    <button onClick={() => handleSaveCategory(category.id)} className="text-green-500 hover:text-green-600"><CheckIcon className="w-5 h-5"/></button>
                                    <button onClick={() => setEditingCategoryId(null)} className="text-red-500 hover:text-red-600"><XIcon className="w-5 h-5"/></button>
                                </>
                           ) : (
                                <>
                                    <button onClick={() => handleEditCategory(category)} className="text-gray-400 hover:text-blue-500"><PencilIcon className="w-5 h-5"/></button>
                                    <button onClick={() => handleDeleteCategory(category.id)} className="text-gray-400 hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                </>
                           )}
                        </div>
                    </div>

                    {/* Items List */}
                    <div className="space-y-3">
                        {category.items.map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md">
                                {editingItemId === item.id ? (
                                    <div className="flex-grow flex items-center gap-2">
                                        <input type="text" value={editItemValue.name} onChange={e => setEditItemValue({...editItemValue, name: e.target.value})} className="flex-grow p-1 rounded bg-white dark:bg-gray-600" />
                                        <select value={editItemValue.type} onChange={e => setEditItemValue({...editItemValue, type: e.target.value as 'numeric' | 'binary'})} className="p-1 rounded bg-white dark:bg-gray-600">
                                            <option value="binary">Binary</option>
                                            <option value="numeric">Numeric</option>
                                        </select>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="font-medium text-gray-800 dark:text-gray-200">{item.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{item.type}</p>
                                    </div>
                                )}
                                <div className="flex space-x-2 ml-4">
                                    {editingItemId === item.id ? (
                                        <>
                                            <button onClick={() => handleSaveItem(category.id, item.id)} className="text-green-500 hover:text-green-600"><CheckIcon className="w-5 h-5"/></button>
                                            <button onClick={() => setEditingItemId(null)} className="text-red-500 hover:text-red-600"><XIcon className="w-5 h-5"/></button>
                                        </>
                                    ) : (
                                        <>
                                            <button onClick={() => handleEditItem(item)} className="text-gray-400 hover:text-blue-500"><PencilIcon className="w-5 h-5"/></button>
                                            <button onClick={() => handleDeleteItem(category.id, item.id)} className="text-gray-400 hover:text-red-500"><TrashIcon className="w-5 h-5"/></button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                     {/* Add New Item Form */}
                     <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-2">
                            <input 
                                type="text"
                                placeholder="New item name"
                                value={newItemForms[category.id]?.name || ''}
                                onChange={e => setNewItemForms(prev => ({...prev, [category.id]: {...prev[category.id], name: e.target.value}}))}
                                className="flex-grow p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:ring-teal-500 focus:border-teal-500"
                            />
                             <select 
                                value={newItemForms[category.id]?.type || 'binary'} 
                                onChange={e => setNewItemForms(prev => ({...prev, [category.id]: {...prev[category.id], type: e.target.value as 'numeric' | 'binary'}}))}
                                className="p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:ring-teal-500 focus:border-teal-500"
                            >
                                <option value="binary">Binary</option>
                                <option value="numeric">Numeric</option>
                            </select>
                            <button onClick={() => handleAddItem(category.id)} className="p-2 bg-teal-500 text-white rounded-md hover:bg-teal-600">
                                <PlusIcon className="w-5 h-5"/>
                            </button>
                        </div>
                     </div>
                </div>
            ))}

            {/* Add New Category Form */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">Add New Category</h3>
                <div className="flex items-center gap-2">
                    <input 
                        type="text"
                        placeholder="Category name"
                        value={newCategoryName}
                        onChange={e => setNewCategoryName(e.target.value)}
                        className="flex-grow p-2 rounded bg-gray-100 dark:bg-gray-700 border border-transparent focus:ring-teal-500 focus:border-teal-500"
                    />
                    <button onClick={handleAddCategory} className="px-4 py-2 bg-teal-500 text-white rounded-md font-semibold hover:bg-teal-600">Add</button>
                </div>
            </div>
        </div>
    );
};