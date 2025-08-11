import React from 'react';
import { X } from 'lucide-react';
import { useFormData } from '../context/formDataContext';
import { batmanQuotes } from '../constants/constants';

const Quotes = ({ position, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const { quotes } = state;

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * batmanQuotes.length);
    dispatch({ type: 'SET_QUOTE', payload: randomIndex });
  };

  return (
    <div
      className="fixed bg-black/80 backdrop-blur-md rounded-lg p-4 border border-yellow-500/30 w-96 z-50"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4 cursor-move">
        <h3 className="text-lg font-semibold text-yellow-400">Batman's Wisdom</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="text-center">
        <p className="text-gray-300 italic mb-4 text-lg leading-relaxed">
          "{batmanQuotes[quotes.current]}"
        </p>
        <button
          onClick={getRandomQuote}
          className="bg-yellow-500 text-black px-4 py-2 rounded hover:bg-yellow-400 transition-all duration-300 hover:scale-105"
        >
          Next Quote
        </button>
      </div>
    </div>
  );
};

export default Quotes;