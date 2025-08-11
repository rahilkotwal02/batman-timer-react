import React from 'react';
import { X, BarChart3, Clock, Target, TrendingUp, Calendar, Award } from 'lucide-react';

const Analytics = ({ position = { x: 300, y: 100 }, onClose, onMouseDown }) => {
  // Get analytics data from localStorage
  const getAnalyticsData = () => {
    const sessions = JSON.parse(localStorage.getItem('batmanPomodoroSessions') || '[]');
    const today = new Date().toDateString();
    const thisWeek = getThisWeekDates();
    
    const todaySessions = sessions.filter(s => new Date(s.date).toDateString() === today);
    const weekSessions = sessions.filter(s => thisWeek.includes(new Date(s.date).toDateString()));
    
    const totalFocusTime = sessions.reduce((total, s) => total + (s.duration || 25), 0);
    const averageSession = sessions.length ? Math.round(totalFocusTime / sessions.length) : 0;
    const completedTasks = JSON.parse(localStorage.getItem('completedTasks') || '[]').length;
    
    return {
      totalSessions: sessions.length,
      todaySessions: todaySessions.length,
      weekSessions: weekSessions.length,
      totalFocusTime,
      averageSession,
      completedTasks,
      streak: calculateStreak(sessions)
    };
  };

  const getThisWeekDates = () => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date.toDateString());
    }
    return dates;
  };

  const calculateStreak = (sessions) => {
    if (!sessions.length) return 0;
    
    let streak = 0;
    const today = new Date();
    const sortedSessions = sessions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    for (let i = 0; i < 30; i++) { // Check last 30 days
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toDateString();
      
      const hasSession = sortedSessions.some(s => new Date(s.date).toDateString() === dateStr);
      if (hasSession) {
        streak++;
      } else if (i > 0) { // Allow today to be without sessions
        break;
      }
    }
    return streak;
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const analytics = getAnalyticsData();

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-6 shadow-lg z-50 w-96"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <BarChart3 className="mr-2" size={20} />
          Gotham Analytics
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Total Sessions */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Total Sessions</p>
              <p className="text-2xl font-bold text-yellow-400">{analytics.totalSessions}</p>
            </div>
            <Target className="text-yellow-400" size={24} />
          </div>
        </div>

        {/* Today's Sessions */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Today</p>
              <p className="text-2xl font-bold text-blue-400">{analytics.todaySessions}</p>
            </div>
            <Calendar className="text-blue-400" size={24} />
          </div>
        </div>

        {/* Focus Time */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Focus Time</p>
              <p className="text-2xl font-bold text-green-400">{formatTime(analytics.totalFocusTime)}</p>
            </div>
            <Clock className="text-green-400" size={24} />
          </div>
        </div>

        {/* Streak */}
        <div className="bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm">Streak</p>
              <p className="text-2xl font-bold text-orange-400">{analytics.streak} days</p>
            </div>
            <Award className="text-orange-400" size={24} />
          </div>
        </div>
      </div>

      {/* Weekly Progress */}
      <div className="mb-4">
        <h4 className="text-white font-semibold mb-3 flex items-center">
          <TrendingUp className="mr-2" size={16} />
          This Week: {analytics.weekSessions} sessions
        </h4>
        <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full transition-all duration-500"
            style={{ width: `${Math.min((analytics.weekSessions / 28) * 100, 100)}%` }}
          />
        </div>
        <p className="text-gray-400 text-sm mt-2">Goal: 4 sessions/day (28/week)</p>
      </div>

      {/* Quick Stats */}
      <div className="border-t border-gray-600 pt-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-300">Average Session</p>
            <p className="text-white font-semibold">{analytics.averageSession} min</p>
          </div>
          <div>
            <p className="text-gray-300">Tasks Completed</p>
            <p className="text-white font-semibold">{analytics.completedTasks}</p>
          </div>
        </div>
      </div>

      {/* Achievement Badge */}
      {analytics.streak >= 7 && (
        <div className="mt-4 p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg text-center">
          <Award className="mx-auto mb-2 text-black" size={20} />
          <p className="text-black font-bold text-sm">Week Warrior! 🏆</p>
        </div>
      )}
    </div>
  );
};

export default Analytics;
