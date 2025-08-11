import React from 'react';
import { X, ChevronLeft, ChevronRight, Plus, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { useFormData } from '../context/formDataContext';

const Calendar = ({ position = { x: 200, y: 200 }, onClose, onMouseDown }) => {
  const { state, dispatch } = useFormData();
  const { calendar } = state;

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const addEvent = (date, text) => {
    if (text.trim()) {
      dispatch({
        type: 'ADD_EVENT',
        payload: { date, text }
      });
    }
  };

  const toggleEvent = (id) => {
    dispatch({ type: 'TOGGLE_EVENT', payload: id });
  };

  const deleteEvent = (id) => {
    dispatch({ type: 'DELETE_EVENT', payload: id });
  };

  const navigateMonth = (direction) => {
    const newMonth = direction === 'prev' 
      ? (calendar.currentMonth === 0 ? 11 : calendar.currentMonth - 1)
      : (calendar.currentMonth === 11 ? 0 : calendar.currentMonth + 1);
    
    const newYear = direction === 'prev' && calendar.currentMonth === 0
      ? calendar.currentYear - 1
      : direction === 'next' && calendar.currentMonth === 11
      ? calendar.currentYear + 1
      : calendar.currentYear;

    dispatch({
      type: 'SET_CALENDAR_MONTH',
      payload: { month: newMonth, year: newYear }
    });
  };

  const selectDate = (day) => {
    const dateStr = `${calendar.currentYear}-${(calendar.currentMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    dispatch({ type: 'SET_SELECTED_DATE', payload: dateStr });
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(calendar.currentMonth, calendar.currentYear);
    const firstDay = getFirstDayOfMonth(calendar.currentMonth, calendar.currentYear);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-8"></div>);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${calendar.currentYear}-${(calendar.currentMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
      const hasEvents = calendar.events?.some(event => event.date === dateStr);
      const isSelected = calendar.selectedDate === dateStr;

      days.push(
        <div
          key={day}
          className={`h-8 flex items-center justify-center cursor-pointer rounded text-sm transition-all
            ${isSelected ? 'bg-yellow-500 text-black font-bold' : 'hover:bg-gray-700'}
            ${hasEvents ? 'ring-2 ring-blue-400' : ''}
          `}
          onClick={() => selectDate(day)}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  const selectedDateEvents = calendar.events?.filter(
    event => event.date === calendar.selectedDate
  ) || [];

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg z-50 w-96"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <CalendarIcon className="mr-2" size={20} />
          Gotham Calendar
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Month Navigation */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => navigateMonth('prev')}
          className="text-gray-400 hover:text-yellow-400 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h4 className="text-white font-semibold">
          {months[calendar.currentMonth]} {calendar.currentYear}
        </h4>
        <button
          onClick={() => navigateMonth('next')}
          className="text-gray-400 hover:text-yellow-400 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-gray-400 text-xs font-semibold p-1">
            {day}
          </div>
        ))}
        {renderCalendar()}
      </div>

      {/* Add Event for Selected Date */}
      {calendar.selectedDate && (
        <div className="border-t border-gray-600 pt-4">
          <h5 className="text-yellow-400 font-semibold mb-2">
            Events for {new Date(calendar.selectedDate).toLocaleDateString()}
          </h5>
          
          {/* Add new event */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Add event..."
              value={calendar.newEventText || ''}
              onChange={(e) => dispatch({ type: 'UPDATE_NEW_EVENT_TEXT', payload: e.target.value })}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addEvent(calendar.selectedDate, calendar.newEventText || '');
                }
              }}
              className="flex-1 bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-yellow-400 outline-none"
            />
            <button
              onClick={() => addEvent(calendar.selectedDate, calendar.newEventText || '')}
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-2 rounded transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Event List */}
          <div className="max-h-32 overflow-y-auto">
            {selectedDateEvents.length === 0 ? (
              <p className="text-gray-400 text-sm">No events for this date</p>
            ) : (
              selectedDateEvents.map(event => (
                <div
                  key={event.id}
                  className={`flex items-center gap-2 p-2 rounded mb-1 ${
                    event.completed ? 'bg-green-800' : 'bg-gray-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={event.completed || false}
                    onChange={() => toggleEvent(event.id)}
                    className="accent-yellow-500"
                  />
                  <span className={`flex-1 ${event.completed ? 'line-through text-gray-400' : 'text-white'}`}>
                    {event.text}
                  </span>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
