import React from 'react';

const SessionCount = ({ sessionCount, setSessionCount }) => {
  return (
    <div className="mt-8 bg-black/50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-yellow-500/30 max-w-md mx-auto">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-300 mb-2">Mission Progress</h3>
        <div className="flex justify-around">
          <div>
            <div className="text-3xl font-bold text-yellow-400">{sessionCount}</div>
            <div className="text-sm text-gray-400">Sessions</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-400">{Math.floor(sessionCount / 4)}</div>
            <div className="text-sm text-gray-400">Cycles</div>
          </div>
        </div>
        <button
          onClick={() => setSessionCount(0)}
          className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm transition-all duration-300 hover:scale-105"
        >
          Reset Count
        </button>
      </div>
    </div>
  );
};

export default SessionCount;