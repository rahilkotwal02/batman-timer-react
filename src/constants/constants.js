export const modes = {
  pomodoro: { 
    time: 25 * 60, 
    label: 'Focus Session', 
    bgGradient: 'from-gray-900 via-gray-800 to-black',
    color: 'from-yellow-400 to-orange-500'
  },
  shortBreak: { 
    time: 5 * 60, 
    label: 'Short Break', 
    bgGradient: 'from-blue-900 via-blue-800 to-gray-900',
    color: 'from-blue-400 to-cyan-500'
  },
  longBreak: { 
    time: 15 * 60, 
    label: 'Long Break', 
    bgGradient: 'from-purple-900 via-purple-800 to-gray-900',
    color: 'from-purple-400 to-pink-500'
  }
};

export const batmanQuotes = [
  "I am vengeance. I am the night. I am Batman!",
  "It's not who I am underneath, but what I do that defines me.",
  "Why do we fall? So we can learn to pick ourselves up.",
  "The night is darkest just before the dawn.",
  "A hero can be anyone, even someone doing something as simple as putting a coat around a young boy's shoulders.",
  "Sometimes it's only madness that makes us what we are.",
  "You either die a hero, or live long enough to see yourself become the villain.",
  "The training is nothing! The will is everything!",
  "Criminals are a superstitious, cowardly lot.",
  "Justice never sleeps."
];

export const defaultSettings = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15
};

export const priorityLevels = {
  normal: { color: 'border-l-yellow-500', icon: null },
  high: { color: 'border-l-orange-500', icon: 'AlertCircle' },
  urgent: { color: 'border-l-red-500', icon: 'Flag' }
};

export const noteCategories = ['General', 'Important', 'Ideas', 'Reminders'];

export const categoryColors = {
  'General': 'bg-yellow-400',
  'Important': 'bg-red-400',
  'Ideas': 'bg-blue-400',
  'Reminders': 'bg-green-400'
};