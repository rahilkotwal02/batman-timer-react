import React from 'react';

const ModalInput = ({ 
  value, 
  onChange, 
  onSubmit, 
  placeholder = "Enter text...", 
  className = "",
  type = "text"
}) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && onSubmit) {
      onSubmit();
    }
  };

  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onKeyPress={handleKeyPress}
      placeholder={placeholder}
      className={`bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-yellow-400 outline-none ${className}`}
    />
  );
};

export default ModalInput;
