import { useState, useEffect, useRef } from 'react';
import { modes, defaultSettings } from '../constants/constants';

export const useTimer = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [currentMode, setCurrentMode] = useState('pomodoro');
  const [sessionCount, setSessionCount] = useState(() => {
    return parseInt(localStorage.getItem('sessionCount') || '0');
  });
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('timerSettings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const intervalRef = useRef(null);

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Update modes with current settings
  const currentModes = {
    pomodoro: { ...modes.pomodoro, time: settings.pomodoro * 60 },
    shortBreak: { ...modes.shortBreak, time: settings.shortBreak * 60 },
    longBreak: { ...modes.longBreak, time: settings.longBreak * 60 }
  };

  // Timer effect with persistence
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      if (timeLeft === 0 && isActive) {
        playNotificationSound();
        showNotification();
        saveSessionToHistory();
        handleModeSwitch();
      }
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, timeLeft, sessionCount, currentModes]);

  // Save session count to localStorage
  useEffect(() => {
    localStorage.setItem('sessionCount', sessionCount.toString());
  }, [sessionCount]);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('timerSettings', JSON.stringify(settings));
  }, [settings]);

  const playNotificationSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      // Create three beeps
      for (let i = 0; i < 3; i++) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime + i * 0.3);
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + i * 0.3);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + i * 0.3 + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.3 + 0.3);
        
        oscillator.start(audioContext.currentTime + i * 0.3);
        oscillator.stop(audioContext.currentTime + i * 0.3 + 0.3);
      }
    } catch (error) {
      console.log('Audio not supported');
    }
  };

  const showNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const modeLabels = {
        pomodoro: 'Focus Session Complete! 🎯',
        shortBreak: 'Short Break Over! ⚡',
        longBreak: 'Long Break Finished! 🚀'
      };

      const nextModeMessages = {
        pomodoro: 'Time for a well-deserved break!',
        shortBreak: 'Ready to focus again?',
        longBreak: 'Let\'s get back to work!'
      };

      new Notification(modeLabels[currentMode], {
        body: nextModeMessages[currentMode],
        icon: '/favicon.ico', // Add your Batman icon here
        badge: '/favicon.ico',
        tag: 'batman-pomodoro',
        requireInteraction: true,
        actions: [
          {
            action: 'start',
            title: 'Start Next Session'
          },
          {
            action: 'dismiss',
            title: 'Dismiss'
          }
        ]
      });
    }
  };

  const saveSessionToHistory = () => {
    const sessions = JSON.parse(localStorage.getItem('batmanPomodoroSessions') || '[]');
    const newSession = {
      id: Date.now(),
      mode: currentMode,
      duration: currentModes[currentMode].time / 60, // in minutes
      date: new Date().toISOString(),
      completed: true
    };
    
    sessions.push(newSession);
    localStorage.setItem('batmanPomodoroSessions', JSON.stringify(sessions));
  };

  const handleModeSwitch = () => {
    setIsActive(false);
    if (currentMode === 'pomodoro') {
      setSessionCount(prev => prev + 1);
      const nextMode = sessionCount % 4 === 3 ? 'longBreak' : 'shortBreak';
      setCurrentMode(nextMode);
      setTimeLeft(currentModes[nextMode].time);
    } else {
      setCurrentMode('pomodoro');
      setTimeLeft(currentModes.pomodoro.time);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(currentModes[currentMode].time);
  };

  const switchMode = (mode) => {
    setCurrentMode(mode);
    setTimeLeft(currentModes[mode].time);
    setIsActive(false);
  };

  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    // Update current timer if in same mode
    const updatedModes = {
      pomodoro: newSettings.pomodoro * 60,
      shortBreak: newSettings.shortBreak * 60,
      longBreak: newSettings.longBreak * 60
    };
    setTimeLeft(updatedModes[currentMode]);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const totalTime = currentModes[currentMode].time;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  return {
    timeLeft,
    isActive,
    currentMode,
    sessionCount,
    settings,
    toggleTimer,
    resetTimer,
    switchMode,
    setSessionCount: (count) => {
      setSessionCount(count);
      localStorage.setItem('sessionCount', count.toString());
    },
    updateSettings,
    formatTime,
    getProgress,
    modes: currentModes
  };
};
