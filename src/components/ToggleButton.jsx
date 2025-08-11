import React from 'react';
import { ListTodo, Quote, Calendar, Timer, StickyNote, BarChart3, Music, Image, Tag, Keyboard } from 'lucide-react';

const iconMap = {
  ListTodo,
  Quote,
  Calendar,
  Timer,
  StickyNote,
  BarChart3,
  Music,      
  Image,     
  Tag,        
  Keyboard,   
};
const ToggleButton = ({ onClick, icon, label }) => {
  const IconComponent = iconMap[icon];

  return (
    <button
      onClick={onClick}
      className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 hover:scale-105"
    >
      {IconComponent && <IconComponent className="w-4 h-4" />}
      <span>{label}</span>
    </button>
  );
};

export default ToggleButton;