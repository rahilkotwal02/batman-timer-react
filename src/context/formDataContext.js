import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { noteCategories } from '../constants/constants';

const FormDataContext = createContext();

// Helper functions for localStorage
const loadFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.log('Storage not available');
  }
};

const initialState = {
  todo: loadFromStorage('batmanTodos', {
    items: [],
    filter: 'all',
    searchTerm: '',
    editingId: null,
    editText: ''
  }),
  quotes: loadFromStorage('batmanQuotes', {
    current: 0
  }),
  calendar: loadFromStorage('batmanCalendar', {
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear(),
    events: [],
    selectedDate: null,
    newEventText: '',
    reminders: []
  }),
  stopwatch: loadFromStorage('batmanStopwatch', {
    time: 0,
    isRunning: false,
    laps: [],
    splits: [],
    startTime: null,
    bestLap: null,
    totalSessions: 0
  }),
  stickyNote: loadFromStorage('batmanStickyNotes', {
    notes: [],
    categories: noteCategories,
    selectedCategory: 'General',
    searchTerm: ''
  }),
  labels: loadFromStorage('batmanLabels', []),
  backgroundImage: loadFromStorage('batmanBackground', null)
};

function formDataReducer(state, action) {
  switch (action.type) {
    // Todo actions
    case 'ADD_TODO':
      return {
        ...state,
        todo: {
          ...state.todo,
          items: [...state.todo.items, {
            id: Date.now(),
            text: action.payload.text.trim(),
            completed: false,
            priority: action.payload.priority || 'normal',
            createdAt: new Date(),
            dueDate: null,
            tags: []
          }]
        }
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todo: {
          ...state.todo,
          items: state.todo.items.map(item =>
            item.id === action.payload ? { ...item, completed: !item.completed } : item
          )
        }
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todo: {
          ...state.todo,
          items: state.todo.items.filter(item => item.id !== action.payload)
        }
      };

    case 'UPDATE_TODO_FILTER':
      return {
        ...state,
        todo: {
          ...state.todo,
          filter: action.payload
        }
      };

    case 'UPDATE_TODO_SEARCH':
      return {
        ...state,
        todo: {
          ...state.todo,
          searchTerm: action.payload
        }
      };

    case 'START_EDIT_TODO':
      return {
        ...state,
        todo: {
          ...state.todo,
          editingId: action.payload.id,
          editText: action.payload.text
        }
      };

    case 'SAVE_EDIT_TODO':
      return {
        ...state,
        todo: {
          ...state.todo,
          items: state.todo.items.map(item =>
            item.id === state.todo.editingId
              ? { ...item, text: state.todo.editText }
              : item
          ),
          editingId: null,
          editText: ''
        }
      };

    case 'UPDATE_EDIT_TEXT':
      return {
        ...state,
        todo: {
          ...state.todo,
          editText: action.payload
        }
      };

    case 'SET_TODO_PRIORITY':
      return {
        ...state,
        todo: {
          ...state.todo,
          items: state.todo.items.map(item =>
            item.id === action.payload.id 
              ? { ...item, priority: action.payload.priority } 
              : item
          )
        }
      };

    // Quotes actions
    case 'SET_QUOTE':
      return {
        ...state,
        quotes: {
          ...state.quotes,
          current: action.payload
        }
      };

    // Calendar actions
    case 'ADD_EVENT':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          events: [...state.calendar.events, {
            id: Date.now(),
            date: action.payload.date,
            text: action.payload.text.trim(),
            completed: false
          }],
          newEventText: ''
        }
      };

    case 'TOGGLE_EVENT':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          events: state.calendar.events.map(event =>
            event.id === action.payload ? { ...event, completed: !event.completed } : event
          )
        }
      };

    case 'DELETE_EVENT':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          events: state.calendar.events.filter(event => event.id !== action.payload)
        }
      };

    case 'SET_SELECTED_DATE':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          selectedDate: action.payload
        }
      };

    case 'UPDATE_NEW_EVENT_TEXT':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          newEventText: action.payload
        }
      };

    case 'SET_CALENDAR_MONTH':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          currentMonth: action.payload.month,
          currentYear: action.payload.year
        }
      };

    // Stopwatch actions
    case 'TOGGLE_STOPWATCH':
      const newIsRunning = !state.stopwatch.isRunning;
      return {
        ...state,
        stopwatch: {
          ...state.stopwatch,
          isRunning: newIsRunning,
          startTime: newIsRunning ? Date.now() : null,
          totalSessions: newIsRunning ? state.stopwatch.totalSessions + 1 : state.stopwatch.totalSessions
        }
      };

    case 'RESET_STOPWATCH':
      return {
        ...state,
        stopwatch: {
          ...state.stopwatch,
          time: 0,
          isRunning: false,
          laps: [],
          splits: [],
          startTime: null
        }
      };

    case 'UPDATE_STOPWATCH_TIME':
      return {
        ...state,
        stopwatch: {
          ...state.stopwatch,
          time: state.stopwatch.time + 1
        }
      };

    case 'ADD_LAP':
      const currentTime = state.stopwatch.time;
      const lastLapTime = state.stopwatch.laps.length > 0
        ? currentTime - state.stopwatch.laps[state.stopwatch.laps.length - 1].totalTime
        : currentTime;

      return {
        ...state,
        stopwatch: {
          ...state.stopwatch,
          laps: [...state.stopwatch.laps, {
            lapNumber: state.stopwatch.laps.length + 1,
            lapTime: lastLapTime,
            totalTime: currentTime,
            timestamp: new Date()
          }],
          bestLap: state.stopwatch.bestLap === null || lastLapTime < state.stopwatch.bestLap
            ? lastLapTime : state.stopwatch.bestLap
        }
      };

    // Sticky Note actions
    case 'ADD_STICKY_NOTE':
      return {
        ...state,
        stickyNote: {
          ...state.stickyNote,
          notes: [...state.stickyNote.notes, {
            id: Date.now(),
            text: action.payload.text.trim(),
            category: action.payload.category,
            createdAt: new Date(),
            color: action.payload.color,
            archived: false
          }]
        }
      };

    case 'DELETE_STICKY_NOTE':
      return {
        ...state,
        stickyNote: {
          ...state.stickyNote,
          notes: state.stickyNote.notes.filter(note => note.id !== action.payload)
        }
      };

    case 'UPDATE_STICKY_SEARCH':
      return {
        ...state,
        stickyNote: {
          ...state.stickyNote,
          searchTerm: action.payload
        }
      };

    case 'SET_STICKY_CATEGORY':
      return {
        ...state,
        stickyNote: {
          ...state.stickyNote,
          selectedCategory: action.payload
        }
      };

    case 'ARCHIVE_STICKY_NOTE':
      return {
        ...state,
        stickyNote: {
          ...state.stickyNote,
          notes: state.stickyNote.notes.map(note =>
            note.id === action.payload ? { ...note, archived: !note.archived } : note
          )
        }
      };

    // Labels actions
    case 'ADD_LABEL':
      return {
        ...state,
        labels: [...(state.labels || []), {
          id: Date.now(),
          name: action.payload.name,
          color: action.payload.color
        }]
      };

    case 'DELETE_LABEL':
      return {
        ...state,
        labels: (state.labels || []).filter(label => label.id !== action.payload)
      };

    case 'UPDATE_LABEL':
      return {
        ...state,
        labels: (state.labels || []).map(label =>
          label.id === action.payload.id 
            ? { ...label, ...action.payload.updates }
            : label
        )
      };

    // Background Image actions
    case 'SET_BACKGROUND_IMAGE':
      return {
        ...state,
        backgroundImage: action.payload
      };

    case 'RESET_BACKGROUND':
      return {
        ...state,
        backgroundImage: null
      };

    default:
      return state;
  }
}

export function FormDataProvider({ children }) {
  const [state, dispatch] = useReducer(formDataReducer, initialState);

  // Save to localStorage whenever state changes
  useEffect(() => {
    saveToStorage('batmanTodos', state.todo);
  }, [state.todo]);

  useEffect(() => {
    saveToStorage('batmanCalendar', state.calendar);
  }, [state.calendar]);

  useEffect(() => {
    saveToStorage('batmanStickyNotes', state.stickyNote);
  }, [state.stickyNote]);

  useEffect(() => {
    saveToStorage('batmanLabels', state.labels);
  }, [state.labels]);

  useEffect(() => {
    saveToStorage('batmanStopwatch', state.stopwatch);
  }, [state.stopwatch]);

  useEffect(() => {
    saveToStorage('batmanQuotes', state.quotes);
  }, [state.quotes]);

  useEffect(() => {
    saveToStorage('batmanBackground', state.backgroundImage);
  }, [state.backgroundImage]);

  return (
    <FormDataContext.Provider value={{ state, dispatch }}>
      {children}
    </FormDataContext.Provider>
  );
}

export function useFormData() {
  const context = useContext(FormDataContext);
  if (context === undefined) {
    throw new Error('useFormData must be used within a FormDataProvider');
  }
  return context;
}
