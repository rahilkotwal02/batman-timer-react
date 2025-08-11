// components/shortcuts.jsx
import React from 'react';
import { X, Keyboard } from 'lucide-react';

const Shortcuts = ({ position, onClose, onMouseDown }) => {
  const shortcuts = [
    { key: 'Space', action: 'Start/Pause Timer' },
    { key: 'R', action: 'Reset Timer' },
    { key: 'S', action: 'Settings' },
    { key: '1', action: 'Switch to Pomodoro' },
    { key: '2', action: 'Switch to Short Break' },
    { key: '3', action: 'Switch to Long Break' },
    { key: 'T', action: 'Toggle Todo' },
    { key: 'Q', action: 'Toggle Quotes' },
    { key: 'C', action: 'Toggle Calendar' },
    { key: 'W', action: 'Toggle Stopwatch' },
    { key: 'N', action: 'Toggle Sticky Notes' },
    { key: 'Esc', action: 'Close Modals' }
  ];

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg z-50 w-80"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <Keyboard className="mr-2" size={20} />
          Keyboard Shortcuts
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        <div className="space-y-2">
          {shortcuts.map((shortcut, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-700 p-3 rounded"
            >
              <span className="text-white">{shortcut.action}</span>
              <kbd className="bg-gray-900 text-yellow-400 px-2 py-1 rounded text-sm font-mono">
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-700 rounded">
        <p className="text-gray-300 text-sm">
          <strong className="text-yellow-400">Tip:</strong> Use these shortcuts to navigate quickly without reaching for your mouse!
        </p>
      </div>
    </div>
  );
};

export default Shortcuts;
