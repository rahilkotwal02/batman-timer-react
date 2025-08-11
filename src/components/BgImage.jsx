import React, { useState } from 'react';
import { X, Upload, RotateCcw } from 'lucide-react';

const BgImage = ({ position, onClose, onMouseDown }) => {
  const [customBg, setCustomBg] = useState(localStorage.getItem('customBg') || '');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target.result;
        setCustomBg(imageUrl);
        localStorage.setItem('customBg', imageUrl);
        document.body.style.backgroundImage = `url(${imageUrl})`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      setCustomBg(urlInput);
      localStorage.setItem('customBg', urlInput);
      document.body.style.backgroundImage = `url(${urlInput})`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      setShowUrlInput(false);
      setUrlInput('');
    }
  };

  const resetToDefault = () => {
    setCustomBg('');
    localStorage.removeItem('customBg');
    document.body.style.backgroundImage = '';
    document.body.className = 'bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen';
  };

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-6 shadow-lg z-50 w-80"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg">Background Settings</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {/* File Upload */}
        <div>
          <label className="block text-white mb-2">Upload Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yellow-500 file:text-black hover:file:bg-yellow-600"
          />
        </div>

        {/* URL Input */}
        <div>
          <button
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
          >
            <Upload size={16} />
            Use Image URL
          </button>
          
          {showUrlInput && (
            <div className="mt-2 space-y-2">
              <input
                type="text"
                placeholder="Enter image URL..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-yellow-400 outline-none"
              />
              <button
                onClick={handleUrlSubmit}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
              >
                Apply URL
              </button>
            </div>
          )}
        </div>

        {/* Reset to Default */}
        <button
          onClick={resetToDefault}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors w-full justify-center"
        >
          <RotateCcw size={16} />
          Reset to Default
        </button>

        {/* Current Background Preview */}
        {customBg && (
          <div className="border border-gray-600 rounded p-2">
            <p className="text-gray-300 text-sm mb-2">Current Background:</p>
            <img
              src={customBg}
              alt="Current background"
              className="w-full h-20 object-cover rounded"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BgImage;
