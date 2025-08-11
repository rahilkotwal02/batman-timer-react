import React from 'react';
import { Play, Pause, RotateCcw, Settings, Moon } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';

const TimeDisplay = ({ 
  timeLeft, 
  currentMode, 
  currentModeData, 
  isActive, 
  toggleTimer, 
  resetTimer, 
  setShowSettings 
}) => {
  const { formatTime, getProgress } = useTimer();

  return (
    <div className="max-w-md mx-auto">
      <div className="relative bg-black/70 backdrop-blur-md rounded-3xl shadow-2xl p-12 text-center border border-yellow-500/30">
        {/* Progress Ring */}
        <div className="absolute inset-4">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#374151" strokeWidth="6" />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              className="transition-all duration-1000"
              style={{
                stroke: currentMode === 'pomodoro' ? '#facc15' : currentMode === 'shortBreak' ? '#3b82f6' : '#a855f7',
                strokeDasharray: `${2 * Math.PI * 45}`,
                strokeDashoffset: `${2 * Math.PI * 45 * (1 - getProgress() / 100)}`,
                filter: 'drop-shadow(0 0 10px currentColor)'
              }}
            />
          </svg>
        </div>

        {/* Timer Content */}
        <div className="relative z-10">
          <div className="mb-4">
            <Moon className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <h2 className="text-lg font-semibold text-gray-300">{currentModeData.label}</h2>
          </div>
          
          <div className="text-6xl font-mono font-bold text-yellow-400 mb-8 filter drop-shadow-lg">
            {formatTime(timeLeft)}
          </div>

          {/* Controls */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={toggleTimer}
              className={`bg-gradient-to-r ${currentModeData.color} text-black p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
            >
              {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            
            <button
              onClick={resetTimer}
              className="bg-gray-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gray-600"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            
            <button
              onClick={() => setShowSettings(true)}
              className="bg-gray-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gray-600"
            >
              <Settings className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeDisplay;