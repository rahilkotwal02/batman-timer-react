import React from 'react';
import { X, Search, Plus, Trash2 } from 'lucide-react';
import { useFormData } from '../context/formDataContext';
import { categoryColors } from '../constants/constants';

const StickyNote = ({ position = { x: 500, y: 300 }, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const { stickyNote } = state;
  const [newNoteText, setNewNoteText] = React.useState('');

  const getCategoryColor = (category) => {
    return categoryColors[category] || 'bg-yellow-400';
  };

  const addStickyNote = () => {
    if (newNoteText.trim()) {
      dispatch({
        type: 'ADD_STICKY_NOTE',
        payload: {
          text: newNoteText.trim(),
          category: stickyNote.selectedCategory,
          color: getCategoryColor(stickyNote.selectedCategory)
        }
      });
      setNewNoteText('');
    }
  };

  const deleteStickyNote = (id) => {
    dispatch({ type: 'DELETE_STICKY_NOTE', payload: id });
  };

  const filteredNotes = stickyNote.notes.filter(note => {
    const matchesSearch = note.text.toLowerCase().includes(stickyNote.searchTerm.toLowerCase());
    const matchesCategory = stickyNote.selectedCategory === 'All' || note.category === stickyNote.selectedCategory;
    return matchesSearch && matchesCategory && !note.archived;
  });

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg z-50 w-80"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
          Batman's Notes
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search notes..."
            value={stickyNote.searchTerm}
            onChange={(e) => dispatch({ type: 'UPDATE_STICKY_SEARCH', payload: e.target.value })}
            className="w-full pl-10 pr-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-yellow-400 outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <label className="block text-gray-300 text-sm mb-2">Category:</label>
        <select
          value={stickyNote.selectedCategory}
          onChange={(e) => dispatch({ type: 'SET_STICKY_CATEGORY', payload: e.target.value })}
          className="w-full bg-gray-700 text-white rounded border border-gray-600 focus:border-yellow-400 outline-none px-3 py-2"
        >
          <option value="All">All Categories</option>
          {stickyNote.categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Add New Note */}
      <div className="mb-4 space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add new note..."
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addStickyNote()}
            className="flex-1 bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-yellow-400 outline-none"
          />
          <button
            onClick={addStickyNote}
            className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-2 rounded transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Notes List */}
      <div className="max-h-60 overflow-y-auto space-y-2">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">No notes yet</div>
            <div className="text-sm text-gray-500">Add your first note above</div>
          </div>
        ) : (
          filteredNotes.map(note => (
            <div
              key={note.id}
              className={`p-3 rounded-lg shadow-sm border-l-4 ${getCategoryColor(note.category)} bg-gray-700`}
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <p className="text-white text-sm leading-relaxed break-words">
                    {note.text}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-400">
                      {note.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => deleteStickyNote(note.id)}
                  className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats Footer */}
      <div className="mt-4 pt-3 border-t border-gray-600">
        <div className="text-xs text-gray-400 text-center">
          {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
          {stickyNote.selectedCategory !== 'All' && ` in ${stickyNote.selectedCategory}`}
        </div>
      </div>
    </div>
  );
};

export default StickyNote;
