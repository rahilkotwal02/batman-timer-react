import React, { useState, useRef, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Music, AlertCircle, SkipForward } from 'lucide-react';

const BackgroundAudio = ({ position = { x: 400, y: 150 }, onClose, onMouseDown }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef(null);

  // Audio tracks with multiple format support for cross-browser compatibility
  const focusTracks = [
    { 
      name: 'Calming Rain', 
      sources: [
        { url: '/assets/sounds/calming-rain-257596.mp3', type: 'audio/mpeg' },
        { url: '/assets/sounds/calming-rain-257596.wav', type: 'audio/wav' }
      ],
      desc: 'Gotham Rain Ambience',
      icon: '🌧️'
    },
    { 
      name: 'Forest Ambience', 
      sources: [
        { url: '/assets/sounds/forest-ambience-296528.mp3', type: 'audio/mpeg' },
        { url: '/assets/sounds/forest-ambience-296528.wav', type: 'audio/wav' }
      ],
      desc: 'Wayne Manor Garden',
      icon: '🌲'
    },
    { 
      name: 'Soothing Ocean', 
      sources: [
        { url: '/assets/sounds/soothing-ocean-waves-372489.mp3', type: 'audio/mpeg' },
        { url: '/assets/sounds/soothing-ocean-waves-372489.wav', type: 'audio/wav' }
      ],
      desc: 'Gotham Harbor Waves',
      icon: '🌊'
    },
    { 
      name: 'White Noise', 
      sources: [
        { url: '/assets/sounds/white-noise-358382.mp3', type: 'audio/mpeg' },
        { url: '/assets/sounds/white-noise-358382.wav', type: 'audio/wav' }
      ],
      desc: 'Batcave Ambience',
      icon: '🔇'
    }
  ];

  // Set up audio sources when track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && focusTracks[currentTrack]) {
      // Clear existing sources
      audio.innerHTML = '';
      
      // Add multiple source elements for browser compatibility
      const track = focusTracks[currentTrack];
      track.sources.forEach(source => {
        const sourceElement = document.createElement('source');
        sourceElement.src = source.url;
        sourceElement.type = source.type;
        audio.appendChild(sourceElement);
      });

      // Add fallback text
      const fallback = document.createTextNode('Your browser does not support the audio element.');
      audio.appendChild(fallback);

      audio.volume = isMuted ? 0 : volume;
      audio.loop = true;
      audio.load(); // Important: reload the audio element with new sources
    }
  }, [currentTrack, volume, isMuted]);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleCanPlay = () => {
      setIsLoading(false);
      setAudioError(null);
    };

    const handleError = (e) => {
      console.error('Audio error:', e);
      setAudioError('Audio files not found. Check if files exist in public/assets/sounds/');
      setIsPlaying(false);
      setIsLoading(false);
    };

    const handleLoadStart = () => {
      setIsLoading(true);
      setAudioError(null);
    };

    const handleLoadedData = () => {
      setIsLoading(false);
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadeddata', handleLoadedData);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('loadeddata', handleLoadedData);
    };
  }, [currentTrack]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        setIsLoading(true);
        await audio.play();
        setIsPlaying(true);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Play failed:', error);
      setAudioError('Cannot play audio. Browser requires user interaction or files are missing.');
      setIsPlaying(false);
      setIsLoading(false);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : newVolume;
    }
  };

  const toggleMute = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (audioRef.current) {
      audioRef.current.volume = newMutedState ? 0 : volume;
    }
  };

  const selectTrack = (index) => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
    setCurrentTrack(index);
    setAudioError(null);
  };

  return (
    <div
      className="fixed bg-gray-800 border border-gray-600 rounded-lg p-4 shadow-lg z-50 w-80"
      style={{ left: position.x, top: position.y }}
      onMouseDown={onMouseDown}
    >
      {/* Audio element - sources will be added dynamically */}
      <audio ref={audioRef} preload="metadata" />

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-yellow-400 font-bold text-lg flex items-center">
          <Music className="mr-2" size={20} />
          Gotham Focus Sounds
        </h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Error Message */}
      {audioError && (
        <div className="mb-4 p-3 bg-red-900 border border-red-600 rounded-lg flex items-center gap-2">
          <AlertCircle size={16} className="text-red-400" />
          <p className="text-red-300 text-sm">{audioError}</p>
        </div>
      )}

      {/* Current Track Info */}
      <div className="text-center mb-4 p-3 bg-gray-700 rounded-lg">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-2xl">{focusTracks[currentTrack]?.icon}</span>
          <div>
            <p className="text-white font-semibold">{focusTracks[currentTrack]?.name}</p>
            <p className="text-gray-400 text-sm">{focusTracks[currentTrack]?.desc}</p>
          </div>
        </div>
      </div>

      {/* Play Controls */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <button
          onClick={() => selectTrack((currentTrack - 1 + focusTracks.length) % focusTracks.length)}
          className="text-gray-400 hover:text-yellow-400 transition-colors"
        >
          <SkipForward size={20} className="rotate-180" />
        </button>
        
        <button
          onClick={togglePlay}
          disabled={isLoading}
          className={`p-3 rounded-full transition-colors ${
            isLoading 
              ? 'bg-gray-600 cursor-not-allowed' 
              : isPlaying
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-yellow-500 hover:bg-yellow-600 text-black'
          }`}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause size={20} />
          ) : (
            <Play size={20} />
          )}
        </button>
        
        <button
          onClick={() => selectTrack((currentTrack + 1) % focusTracks.length)}
          className="text-gray-400 hover:text-yellow-400 transition-colors"
        >
          <SkipForward size={20} />
        </button>
        
        <button
          onClick={toggleMute}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* Volume Control */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <VolumeX size={16} className="text-gray-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 accent-yellow-500"
          />
          <Volume2 size={16} className="text-gray-400" />
        </div>
        <p className="text-center text-xs text-gray-400">
          Volume: {Math.round(volume * 100)}%
        </p>
      </div>

      {/* Track Selection */}
      <div className="space-y-2">
        <label className="block text-gray-300 text-sm mb-2">🎵 Sound Selection</label>
        {focusTracks.map((track, index) => (
          <button
            key={index}
            onClick={() => selectTrack(index)}
            className={`w-full text-left p-3 rounded-lg transition-colors flex items-center gap-3 ${
              index === currentTrack
                ? 'bg-yellow-500 text-black shadow-lg'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
          >
            <span className="text-xl">{track.icon}</span>
            <div>
              <span className="font-medium block">{track.name}</span>
              <span className="text-xs opacity-75 block">{track.desc}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Status */}
      <div className="mt-4 pt-3 border-t border-gray-600">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-400' : 'bg-gray-400'}`} />
            <span className="text-gray-400">
              {isPlaying ? 'Playing' : 'Stopped'}
            </span>
          </div>
          <span className="text-gray-500">
            Track {currentTrack + 1} of {focusTracks.length}
          </span>
        </div>
        
        <div className="mt-2 text-center">
          <p className="text-gray-500 text-xs">
            Ensure audio files exist in public/assets/sounds/
          </p>
        </div>
      </div>
    </div>
  );
};

export default BackgroundAudio;
