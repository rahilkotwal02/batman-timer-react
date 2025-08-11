import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useFormData } from '../context/formDataContext';

const Stopwatch = ({ position, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const { stopwatch } = state;

  useEffect(() => {
    let stopwatchInterval;
    if (stopwatch.isRunning) {
      stopwatchInterval = setInterval(() => {
        dispatch({ type: 'UPDATE_STOPWATCH_TIME' });
      }, 10); // Update every 10ms for more precision
    }
    return () => clearInterval(stopwatchInterval);
  }, [stopwatch.isRunning, dispatch]);

  const formatStopwatchTime = (centiseconds) => {
    const totalSeconds = Math.floor(centiseconds / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const cs = centiseconds % 100;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
  };

  const toggleStopwatch = () => {
    dispatch({ type: 'TOGGLE_STOPWATCH' });
  };

  const resetStopwatch = () => {
    dispatch({ type: 'RESET_STOPWATCH' });
  };

  const addLap = () => {
    dispatch({ type: 'ADD_LAP' });
  };

  return (
    <div
      className="fixed bg-black/90 backdrop-blur-md rounded-lg p-4 border border-yellow-500/30 w-80 z-50"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      <div className="flex justify-between items-center mb-4 cursor-move">
        <h3 className="text-lg font-semibold text-yellow-400">Precision Timer</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <div className="text-center">
        <div className="text-4xl font-mono text-white mb-4 bg-gray-900 p-4 rounded">
          {formatStopwatchTime(stopwatch.time)}
        </div>
        
        <div className="flex justify-center space-x-2 mb-4">
          <button
            onClick={toggleStopwatch}
            className="bg-yellow-500 text-black px-4 py-2 rounded font-semibold hover:bg-yellow-400 transition-all duration-300 hover:scale-105"
          >
            {stopwatch.isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={resetStopwatch}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-500 transition-all duration-300 hover:scale-105"
          >
            Reset
          </button>
          <button
            onClick={addLap}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition-all duration-300 hover:scale-105"
            disabled={!stopwatch.isRunning}
          >
            Lap
          </button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
          <div className="bg-gray-800 p-2 rounded">
            <div className="text-gray-400">Total Sessions</div>
            <div className="text-white font-bold">{stopwatch.totalSessions}</div>
          </div>
          <div className="bg-gray-800 p-2 rounded">
            <div className="text-gray-400">Best Lap</div>
            <div className="text-white font-bold">
              {stopwatch.bestLap ? formatStopwatchTime(stopwatch.bestLap) : '--:--'}
            </div>
          </div>
        </div>
        
        {/* Laps */}
        {stopwatch.laps.length > 0 && (
          <div className="max-h-32 overflow-y-auto bg-gray-900 rounded p-2">
            <div className="text-sm text-gray-400 mb-2">Lap Times:</div>
            {stopwatch.laps.map((lap, index) => (
              <div key={index} className="flex justify-between text-xs text-gray-300 py-1">
                <span>Lap {lap.lapNumber}:</span>
                <span className="font-mono">{formatStopwatchTime(lap.lapTime)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Stopwatch;