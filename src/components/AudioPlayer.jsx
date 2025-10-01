import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Volume2, Gauge } from 'lucide-react';

const AudioPlayer = ({ audioFile, title = "Story Audio", storyText = "" }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showText, setShowText] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      if (audio && !isNaN(audio.currentTime)) {
        setCurrentTime(audio.currentTime);
      }
    };
    
    const updateDuration = () => {
      if (audio && !isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    
    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
    } catch (error) {
      console.error('Erro ao reproduzir áudio:', error);
    }
  };

  const restart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    
    audio.currentTime = 0;
    setCurrentTime(0);
    if (!isPlaying) {
      try {
        await audio.play();
      } catch (error) {
        console.error('Erro ao reproduzir áudio:', error);
      }
    }
  };

  // IMPLEMENTAÇÃO ROBUSTA DOS CONTROLES DE NAVEGAÇÃO
  const skipTime = (seconds) => {
    const audio = audioRef.current;
    
    if (!audio) {
      console.log('❌ Elemento de áudio não encontrado');
      return;
    }

    // Verificar se o áudio está carregado
    if (isNaN(audio.duration) || audio.duration === 0) {
      console.log('❌ Áudio não carregado ainda');
      return;
    }

    const currentTime = audio.currentTime;
    const newTime = Math.max(0, Math.min(currentTime + seconds, audio.duration));
    
    console.log(`🎵 Navegação temporal: ${seconds > 0 ? '+' : ''}${seconds}s | ${currentTime.toFixed(1)}s → ${newTime.toFixed(1)}s`);
    
    // Aplicar o novo tempo diretamente
    audio.currentTime = newTime;
    
    // Forçar atualização do estado
    setCurrentTime(newTime);
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio || isNaN(audio.duration)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const changePlaybackRate = (rate) => {
    setPlaybackRate(rate);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="w-full max-w-md mx-auto bg-card border rounded-lg p-4 shadow-sm">
      <audio
        ref={audioRef}
        src={audioFile ? `/${audioFile}` : '/story_1_irish_male.wav'}
        preload="metadata"
        volume={volume}
      />
      
      <div className="flex items-center gap-2 mb-3">
        <Volume2 className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{title}</span>
        <span className="text-xs text-muted-foreground ml-auto">
          Irish English • {playbackRate}x
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Button
          onClick={restart}
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0"
          title="Reiniciar"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        {/* CONTROLES DE NAVEGAÇÃO CORRIGIDOS */}
        <button
          onClick={() => skipTime(-10)}
          className="h-8 px-2 text-xs bg-blue-500 hover:bg-blue-600 text-white rounded border cursor-pointer transition-colors"
          title="Voltar 10s"
          type="button"
        >
          ⏪ 10s
        </button>

        <button
          onClick={() => skipTime(-5)}
          className="h-8 px-2 text-xs bg-blue-500 hover:bg-blue-600 text-white rounded border cursor-pointer transition-colors"
          title="Voltar 5s"
          type="button"
        >
          5s
        </button>

        <button
          onClick={() => skipTime(-3)}
          className="h-8 px-2 text-xs bg-blue-500 hover:bg-blue-600 text-white rounded border cursor-pointer transition-colors"
          title="Voltar 3s"
          type="button"
        >
          3s
        </button>

        <Button
          onClick={togglePlayPause}
          variant="default"
          size="sm"
          className="h-10 w-10 p-0 rounded-full"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </Button>

        <button
          onClick={() => skipTime(3)}
          className="h-8 px-2 text-xs bg-green-500 hover:bg-green-600 text-white rounded border cursor-pointer transition-colors"
          title="Avançar 3s"
          type="button"
        >
          3s
        </button>

        <button
          onClick={() => skipTime(5)}
          className="h-8 px-2 text-xs bg-green-500 hover:bg-green-600 text-white rounded border cursor-pointer transition-colors"
          title="Avançar 5s"
          type="button"
        >
          5s
        </button>

        <button
          onClick={() => skipTime(10)}
          className="h-8 px-2 text-xs bg-green-500 hover:bg-green-600 text-white rounded border cursor-pointer transition-colors"
          title="Avançar 10s"
          type="button"
        >
          ⏩ 10s
        </button>
      </div>

      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
        
        <div className="flex items-center gap-1">
          <Gauge className="h-3 w-3 text-muted-foreground" />
          <select
            value={playbackRate}
            onChange={(e) => changePlaybackRate(parseFloat(e.target.value))}
            className="text-xs bg-background border rounded px-1 py-0.5"
          >
            <option value={0.5}>0.5x</option>
            <option value={0.75}>0.75x</option>
            <option value={1}>1x</option>
            <option value={1.25}>1.25x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </div>
      </div>

      <div 
        className="w-full h-2 bg-muted rounded-full cursor-pointer overflow-hidden mb-3"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Volume2 className="h-3 w-3 text-muted-foreground" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => {
            const newVolume = parseFloat(e.target.value);
            setVolume(newVolume);
            if (audioRef.current) {
              audioRef.current.volume = newVolume;
            }
          }}
          className="flex-1 h-1 bg-muted rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-xs text-muted-foreground w-8">
          {Math.round(volume * 100)}%
        </span>
      </div>

      {storyText && (
        <div className="mt-6">
          <Button
            onClick={() => setShowText(!showText)}
            variant="outline"
            size="sm"
            className="w-full text-sm font-medium bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-blue-200 text-blue-700 transition-all duration-200"
          >
            {showText ? '📖 Ocultar História' : '📚 Mostrar História Completa'}
          </Button>
          
          {showText && (
            <div className="mt-4 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-blue-100 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3">
                <h3 className="font-semibold text-lg">Learning English with Real Expressions</h3>
                <p className="text-blue-100 text-sm">Contextual Story with Irish Accent</p>
              </div>
              
              <div className="p-6 max-h-96 overflow-y-auto">
                <div className="prose prose-lg max-w-none">
                  <div className="space-y-4 text-gray-800 leading-relaxed">
                    {storyText.split('\\n\\n').map((paragraph, index) => {
                      if (paragraph.trim() === '') return null;
                      
                      return (
                        <p key={index} className="text-base leading-7 text-gray-700">
                          {paragraph}
                        </p>
                      );
                    }).filter(Boolean)}
                  </div>
                </div>
                
                {isPlaying && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-800 font-medium">Reproduzindo</span>
                      </div>
                      <div className="text-green-700 text-sm">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </div>
                      <div className="text-green-600 text-sm bg-green-100 px-2 py-1 rounded-full">
                        {playbackRate}x velocidade
                      </div>
                    </div>
                    <div className="mt-2 w-full bg-green-200 rounded-full h-1">
                      <div 
                        className="bg-green-500 h-1 rounded-full transition-all duration-300"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
