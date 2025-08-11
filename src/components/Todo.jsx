import React from 'react';
import { X, Search, Flag, AlertCircle, Edit3, Trash2, Save } from 'lucide-react';
import { useFormData } from '../context/formDataContext';

const Todo = ({ position, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const { todo } = state;

  const addTodoItem = (text, priority = 'normal') => {
    if (text.trim()) {
      dispatch({ type: 'ADD_TODO', payload: { text, priority } });
    }
  };

  const toggleTodoItem = (id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const deleteTodoItem = (id) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  const startEditingTodo = (id, text) => {
    dispatch({ type: 'START_EDIT_TODO', payload: { id, text } });
  };

  const saveEditTodo = () => {
    dispatch({ type: 'SAVE_EDIT_TODO' });
  };

  const filteredTodos = todo.items.filter(item => {
    const matchesFilter = todo.filter === 'all' || 
      (todo.filter === 'active' && !item.completed) ||
      (todo.filter === 'completed' && item.completed);
    
    const matchesSearch = item.text.toLowerCase().includes(todo.searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div
      className="fixed bg-black/90 backdrop-blur-md rounded-lg p-4 border border-yellow-500/30 w-96 max-h-96 overflow-hidden z-50"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4 cursor-move">
        <h3 className="text-lg font-semibold text-yellow-400">Mission Control</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Search and Filter */}
      <div className="mb-4 space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search missions..."
            value={todo.searchTerm}
            onChange={(e) => dispatch({ type: 'UPDATE_TODO_SEARCH', payload: e.target.value })}
            className="flex-1 px-3 py-1 bg-gray-800 border border-gray-600 rounded text-white text-sm"
          />
          <Search className="w-4 h-4 mt-2 text-gray-400" />
        </div>
        
        <div className="flex gap-1">
          {['all', 'active', 'completed'].map(filter => (
            <button
              key={filter}
              onClick={() => dispatch({ type: 'UPDATE_TODO_FILTER', payload: filter })}
              className={`px-2 py-1 rounded text-xs ${
                todo.filter === filter 
                  ? 'bg-yellow-500 text-black' 
                  : 'bg-gray-700 text-gray-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      
      {/* Add New Todo */}
      <div className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add new mission..."
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                const priority = e.target.nextElementSibling.value;
                addTodoItem(e.target.value, priority);
                e.target.value = '';
                e.target.nextElementSibling.value = 'normal';
              }
            }}
          />
          <select
            onChange={(e) => {
              const input = e.target.previousElementSibling;
              if (input.value.trim()) {
                addTodoItem(input.value, e.target.value);
                input.value = '';
                e.target.value = 'normal';
              }
            }}
            className="bg-gray-800 text-white rounded px-2"
          >
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>
      
      {/* Todo Items */}
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {filteredTodos.map(item => (
          <div key={item.id} className="bg-gray-800 p-2 rounded border-l-4 border-l-yellow-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center flex-1">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTodoItem(item.id)}
                  className="mr-2"
                />
                {todo.editingId === item.id ? (
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      value={todo.editText}
                      onChange={(e) => dispatch({ type: 'UPDATE_EDIT_TEXT', payload: e.target.value })}
                      className="flex-1 px-2 py-1 bg-gray-700 text-white rounded text-sm"
                      autoFocus
                    />
                    <button
                      onClick={saveEditTodo}
                      className="text-green-400 hover:text-green-300"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <span className={`flex-1 ${item.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                    {item.text}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-1 ml-2">
                {/* Priority indicator */}
                {item.priority === 'urgent' && <Flag className="w-3 h-3 text-red-400" />}
                {item.priority === 'high' && <AlertCircle className="w-3 h-3 text-orange-400" />}
                
                {!todo.editingId && (
                  <>
                    <button
                      onClick={() => startEditingTodo(item.id, item.text)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => deleteTodoItem(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;