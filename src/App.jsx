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
    shortcuts: { visible: false, x: 450, y: 200 }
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
        case 'escape':
          closeAllModals();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showSettings]);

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
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {/* Header */}
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">
            Gotham's Most Efficient Time Management System
          </h1>
          <p className="text-gray-300">Channel your inner Dark Knight with focused productivity</p>
        </header>

        {/* Main Timer */}
        <div className="flex justify-center mb-8">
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
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <ToggleButton 
            onClick={() => toggleComponent('todo')} 
            icon="ListTodo" 
            label="Tasks" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('quotes')} 
            icon="Quote" 
            label="Quotes" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('calendar')} 
            icon="Calendar" 
            label="Calendar" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('stopwatch')} 
            icon="Timer" 
            label="Stopwatch" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('stickyNote')} 
            icon="StickyNote" 
            label="Notes" 
          />
          <ToggleButton 
            onClick={() => toggleComponent('shortcuts')} 
            icon="Settings" 
            label="Shortcuts" 
          />
        </div>

        {/* Components */}
        {components.todo.visible && (
          <Todo
            position={{ x: components.todo.x, y: components.todo.y }}
            onClose={() => toggleComponent('todo')}
            onMouseDown={(e) => handleMouseDown(e, 'todo')}
          />
        )}

        {components.quotes.visible && (
          <Quotes
            position={{ x: components.quotes.x, y: components.quotes.y }}
            onClose={() => toggleComponent('quotes')}
            onMouseDown={(e) => handleMouseDown(e, 'quotes')}
          />
        )}

        {components.calendar.visible && (
          <Calendar
            position={{ x: components.calendar.x, y: components.calendar.y }}
            onClose={() => toggleComponent('calendar')}
            onMouseDown={(e) => handleMouseDown(e, 'calendar')}
          />
        )}

        {components.stopwatch.visible && (
          <Stopwatch
            position={{ x: components.stopwatch.x, y: components.stopwatch.y }}
            onClose={() => toggleComponent('stopwatch')}
            onMouseDown={(e) => handleMouseDown(e, 'stopwatch')}
          />
        )}

        {components.stickyNote.visible && (
          <StickyNote
            position={{ x: components.stickyNote.x, y: components.stickyNote.y }}
            onClose={() => toggleComponent('stickyNote')}
            onMouseDown={(e) => handleMouseDown(e, 'stickyNote')}
          />
        )}

        {components.shortcuts.visible && (
          <Shortcuts
            position={{ x: components.shortcuts.x, y: components.shortcuts.y }}
            onClose={() => toggleComponent('shortcuts')}
            onMouseDown={(e) => handleMouseDown(e, 'shortcuts')}
          />
        )}

        {/* Settings Modal */}
        {showSettings && (
          <Modal title="Timer Settings" onClose={() => setShowSettings(false)}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Pomodoro (minutes)</label>
                <input
                  type="number"
                  value={settings.pomodoro}
                  onChange={(e) => updateSettings({...settings, pomodoro: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Short Break (minutes)</label>
                <input
                  type="number"
                  value={settings.shortBreak}
                  onChange={(e) => updateSettings({...settings, shortBreak: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Long Break (minutes)</label>
                <input
                  type="number"
                  value={settings.longBreak}
                  onChange={(e) => updateSettings({...settings, longBreak: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                />
              </div>
            </div>
          </Modal>
        )}
      </div>
    </FormDataProvider>
  );
};

export default App;
