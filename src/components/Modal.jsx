import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ children, onClose, title }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-black/70 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-yellow-500/30 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          {title && <h3 className="text-lg font-semibold text-gray-300">{title}</h3>}
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;