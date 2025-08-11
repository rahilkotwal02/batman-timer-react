import React from 'react';
import { X, Tag, Plus, Trash2 } from 'lucide-react';
import { useFormData } from '../context/formDataContext';

const Labels = ({ position, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const [newLabel, setNewLabel] = React.useState('');
  const [selectedColor, setSelectedColor] = React.useState('#fbbf24');

  const colors = [
    '#fbbf24', '#ef4444', '#10b981', '#3b82f6', 
    '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'
  ];

  const addLabel = () => {
    if (newLabel.trim()) {
      dispatch({
        type: 'ADD_LABEL',
        payload: {
          name: newLabel.trim(),
          color: selectedColor
        }
      });
      setNewLabel('');
    }
  };

  const deleteLabel = (id) => {
    dispatch({ type: 'DELETE_LABEL', payload: id });
  };

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg z-50 w-80"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <Tag className="mr-2" size={20} />
          Labels Manager
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Add New Label */}
      <div className="mb-4 space-y-3">
        <input
          type="text"
          placeholder="Label name..."
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addLabel()}
          className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-yellow-400 outline-none"
        />
        
        <div className="flex gap-2 items-center">
          <span className="text-gray-300 text-sm">Color:</span>
          {colors.map(color => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-6 h-6 rounded-full border-2 ${
                selectedColor === color ? 'border-white' : 'border-gray-600'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <button
          onClick={addLabel}
          className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded transition-colors w-full justify-center"
        >
          <Plus size={16} />
          Add Label
        </button>
      </div>

      {/* Labels List */}
      <div className="max-h-60 overflow-y-auto">
        {state.labels?.length === 0 ? (
          <p className="text-gray-400 text-center py-4">No labels created</p>
        ) : (
          <div className="space-y-2">
            {state.labels?.map(label => (
              <div
                key={label.id}
                className="flex items-center gap-3 bg-gray-700 p-3 rounded"
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: label.color }}
                />
                <span className="flex-1 text-white">{label.name}</span>
                <button
                  onClick={() => deleteLabel(label.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Labels;
