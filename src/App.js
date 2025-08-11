import React from 'react';
import { FormDataProvider } from './context/formDataContext';
import TimeDisplay from './components/TimeDisplay';
import ToggleButton from './components/ToggleButton';
import SessionCount from './components/SessionCount';
import Todo from './components/Todo';
import Quotes from './components/Quotes';
import Calendar from './components/Calendar';
import Stopwatch from './components/Stopwatch';
import StickyNote from './components/StickyNote';
import BgImage from './components/BgImage';
import Labels from './components/Labels';
import Shortcuts from './components/shortcuts';
import Analytics from './components/Analytics';
import BackgroundAudio from './components/BackgroundAudio';
import Modal from './components/Modal';
import { useTimer } from './hooks/useTimer';
import { useState, useEffect } from 'react';

const App = () => {
  const {
    timeLeft,
    isActive,
    currentMode,
    sessionCount,
    settings,
    toggleTimer,
    resetTimer,
    switchMode,
    setSessionCount,
    updateSettings,
    modes
  } = useTimer();

  const [showSettings, setShowSettings] = useState(false);
  const [components, setComponents] = useState({
    todo: { visible: false, x: 50, y: 100 },
    quotes: { visible: false, x: 300, y: 150 },
    calendar: { visible: false, x: 200, y: 200 },
    stopwatch: { visible: false, x: 400, y: 100 },
    stickyNote: { visible: false, x: 500, y: 300 },
    bgImage: { visible: false, x: 150, y: 250 },
    labels: { visible: false, x: 350, y: 250 },
    shortcuts: { visible: false, x: 450, y: 200 },
    analytics: { visible: false, x: 100, y: 50 },
    backgroundAudio: { visible: false, x: 400, y: 150 }
  });

  const [dragState, setDragState] = useState({
    dragging: null,
    offset: { x: 0, y: 0 }
  });

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          toggleTimer();
          break;
        case 'r':
          resetTimer();
          break;
        case 's':
          setShowSettings(!showSettings);
          break;
        case '1':
          switchMode('pomodoro');
          break;
        case '2':
          switchMode('shortBreak');
          break;
        case '3':
          switchMode('longBreak');
          break;
        case 't':
          toggleComponent('todo');
          break;
        case 'q':
          toggleComponent('quotes');
          break;
        case 'c':
          toggleComponent('calendar');
          break;
        case 'w':
          toggleComponent('stopwatch');
          break;
        case 'n':
          toggleComponent('stickyNote');
          break;
        case 'a':
          toggleComponent('analytics');
          break;
        case 'm':
          toggleComponent('backgroundAudio');
          break;
        case 'b':
          toggleComponent('bgImage');
          break;
        case 'l':
          toggleComponent('labels');
          break;
        case 'h':
          toggleComponent('shortcuts');
          break;
        case 'escape':
          closeAllModals();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showSettings, toggleTimer, resetTimer, switchMode]);

  // Drag functionality
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (dragState.dragging) {
        setComponents(prev => ({
          ...prev,
          [dragState.dragging]: {
            ...prev[dragState.dragging],
            x: e.clientX - dragState.offset.x,
            y: e.clientY - dragState.offset.y
          }
        }));
      }
    };

    const handleMouseUp = () => {
      setDragState({ dragging: null, offset: { x: 0, y: 0 } });
    };

    if (dragState.dragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragState]);

  // Load custom background on component mount
  useEffect(() => {
    const customBg = localStorage.getItem('customBg');
    if (customBg) {
      document.body.style.backgroundImage = `url(${customBg})`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundAttachment = 'fixed';
    }
  }, []);

  const toggleComponent = (componentName) => {
    setComponents(prev => ({
      ...prev,
      [componentName]: {
        ...prev[componentName],
        visible: !prev[componentName].visible
      }
    }));
  };

  const closeAllModals = () => {
    setShowSettings(false);
    setComponents(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(key => {
        updated[key] = { ...updated[key], visible: false };
      });
      return updated;
    });
  };

  const handleMouseDown = (e, componentName) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setDragState({
      dragging: componentName,
      offset: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    });
  };

  const currentModeData = modes[currentMode];

  return (
    <FormDataProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-x-hidden">
        {/* Header */}
        <header className="text-center py-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
            Gotham's Most Efficient Time Management System
          </h1>
          <p className="text-gray-300 text-lg">Channel your inner Dark Knight with focused productivity</p>
        </header>

        {/* Main Timer */}
        <div className="flex justify-center mb-8 px-4">
          <TimeDisplay
            timeLeft={timeLeft}
            currentMode={currentMode}
            currentModeData={currentModeData}
            isActive={isActive}
            toggleTimer={toggleTimer}
            resetTimer={resetTimer}
            setShowSettings={setShowSettings}
          />
        </div>

        {/* Session Count */}
        <SessionCount 
          sessionCount={sessionCount}
          setSessionCount={setSessionCount}
        />

        {/* Toggle Buttons */}
        <div className="flex justify-center gap-2 md:gap-4 mb-8 flex-wrap px-4 max-w-4xl mx-auto">
          <ToggleButton 
            onClick={() => toggleComponent('todo')} 
            icon="ListTodo" 
            label="Tasks"
            shortcut="T" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('quotes')} 
            icon="Quote" 
            label="Quotes"
            shortcut="Q" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('calendar')} 
            icon="Calendar" 
            label="Calendar"
            shortcut="C" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('stopwatch')} 
            icon="Timer" 
            label="Stopwatch"
            shortcut="W" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('stickyNote')} 
            icon="StickyNote" 
            label="Notes"
            shortcut="N" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('analytics')} 
            icon="BarChart3" 
            label="Analytics"
            shortcut="A" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('backgroundAudio')} 
            icon="Music" 
            label="Audio"
            shortcut="M" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('bgImage')} 
            icon="Image" 
            label="Background"
            shortcut="B" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('labels')} 
            icon="Tag" 
            label="Labels"
            shortcut="L" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('shortcuts')} 
            icon="Keyboard" 
            label="Help"
            shortcut="H" 
          />
        </div>

        {/* Draggable Components */}
        {components.todo?.visible && (
          <Todo
            position={{ 
              x: components.todo?.x || 50, 
              y: components.todo?.y || 100 
            }}
            onClose={() => toggleComponent('todo')}
            onMouseDown={(e) => handleMouseDown(e, 'todo')}
          />
        )}

        {components.quotes?.visible && (
          <Quotes
            position={{ 
              x: components.quotes?.x || 300, 
              y: components.quotes?.y || 150 
            }}
            onClose={() => toggleComponent('quotes')}
            onMouseDown={(e) => handleMouseDown(e, 'quotes')}
          />
        )}

        {components.calendar?.visible && (
          <Calendar
            position={{ 
              x: components.calendar?.x || 200, 
              y: components.calendar?.y || 200 
            }}
            onClose={() => toggleComponent('calendar')}
            onMouseDown={(e) => handleMouseDown(e, 'calendar')}
          />
        )}

        {components.stopwatch?.visible && (
          <Stopwatch
            position={{ 
              x: components.stopwatch?.x || 400, 
              y: components.stopwatch?.y || 100 
            }}
            onClose={() => toggleComponent('stopwatch')}
            onMouseDown={(e) => handleMouseDown(e, 'stopwatch')}
          />
        )}

        {components.stickyNote?.visible && (
          <StickyNote
            position={{ 
              x: components.stickyNote?.x || 500, 
              y: components.stickyNote?.y || 300 
            }}
            onClose={() => toggleComponent('stickyNote')}
            onMouseDown={(e) => handleMouseDown(e, 'stickyNote')}
          />
        )}

        {components.bgImage?.visible && (
          <BgImage
            position={{ 
              x: components.bgImage?.x || 150, 
              y: components.bgImage?.y || 250 
            }}
            onClose={() => toggleComponent('bgImage')}
            onMouseDown={(e) => handleMouseDown(e, 'bgImage')}
          />
        )}

        {components.labels?.visible && (
          <Labels
            position={{ 
              x: components.labels?.x || 350, 
              y: components.labels?.y || 250 
            }}
            onClose={() => toggleComponent('labels')}
            onMouseDown={(e) => handleMouseDown(e, 'labels')}
          />
        )}

        {components.shortcuts?.visible && (
          <Shortcuts
            position={{ 
              x: components.shortcuts?.x || 450, 
              y: components.shortcuts?.y || 200 
            }}
            onClose={() => toggleComponent('shortcuts')}
            onMouseDown={(e) => handleMouseDown(e, 'shortcuts')}
          />
        )}

        {components.analytics?.visible && (
          <Analytics
            position={{ 
              x: components.analytics?.x || 100, 
              y: components.analytics?.y || 50 
            }}
            onClose={() => toggleComponent('analytics')}
            onMouseDown={(e) => handleMouseDown(e, 'analytics')}
          />
        )}

        {components.backgroundAudio?.visible && (
          <BackgroundAudio
            position={{ 
              x: components.backgroundAudio?.x || 400, 
              y: components.backgroundAudio?.y || 150 
            }}
            onClose={() => toggleComponent('backgroundAudio')}
            onMouseDown={(e) => handleMouseDown(e, 'backgroundAudio')}
          />
        )}

        {/* Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <Modal title="⚙️ Timer Settings" onClose={() => setShowSettings(false)}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-yellow-400">
                    🎯 Pomodoro Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={settings.pomodoro}
                    onChange={(e) => updateSettings({...settings, pomodoro: parseInt(e.target.value) || 25})}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50 outline-none transition-all"
                  />
                  <p className="text-gray-400 text-xs mt-1">Recommended: 25 minutes</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-blue-400">
                    ☕ Short Break Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={settings.shortBreak}
                    onChange={(e) => updateSettings({...settings, shortBreak: parseInt(e.target.value) || 5})}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 outline-none transition-all"
                  />
                  <p className="text-gray-400 text-xs mt-1">Recommended: 5 minutes</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-purple-400">
                    🌙 Long Break Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={settings.longBreak}
                    onChange={(e) => updateSettings({...settings, longBreak: parseInt(e.target.value) || 15})}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-400 focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 outline-none transition-all"
                  />
                  <p className="text-gray-400 text-xs mt-1">Recommended: 15-30 minutes</p>
                </div>

                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="text-yellow-400 font-semibold mb-2">💡 Pro Tips</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Use 25-minute focus sessions for optimal concentration</li>
                    <li>• Take short breaks to recharge your mind</li>
                    <li>• Long breaks every 4 sessions prevent burnout</li>
                  </ul>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-600">
                  <button
                    onClick={() => {
                      updateSettings({ pomodoro: 25, shortBreak: 5, longBreak: 15 });
                    }}
                    className="flex-1 bg-gray-600 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Reset to Default
                  </button>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg transition-colors font-semibold"
                  >
                    Save Settings
                  </button>
                </div>
              </div>
            </Modal>
          </div>
        )}

        {/* Keyboard Shortcuts Info */}
        <div className="fixed bottom-4 right-4 z-20">
          <div className="bg-gray-800 bg-opacity-90 text-gray-300 text-xs p-2 rounded-lg border border-gray-600">
            Press <kbd className="bg-gray-700 px-1 rounded text-yellow-400">H</kbd> for shortcuts
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-400 text-sm relative z-10">
          <div className="max-w-2xl mx-auto px-4">
            <p className="mb-2">🦇 Batman Pomodoro Timer - Channel your inner Dark Knight</p>
            <p className="text-xs">
              Press <kbd className="bg-gray-700 px-1 rounded text-yellow-400">Space</kbd> to start/pause | 
              <kbd className="bg-gray-700 px-1 rounded text-yellow-400 ml-1">Esc</kbd> to close all modals
            </p>
            <p className="text-xs mt-2 text-gray-500">
              "It's not who I am underneath, but what I do that defines me." - Batman
            </p>
          </div>
        </footer>

        {/* Background overlay for better text readability */}
        <div className="fixed inset-0 bg-black bg-opacity-30 pointer-events-none z-0"></div>
      </div>
    </FormDataProvider>
  );
};

export default App;
