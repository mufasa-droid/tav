'use client';

import * as React from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { formatDuration } from '@/lib/utils';

interface LessonPlayerProps {
  title: string;
  durationSeconds?: number | null;
  videoPlaybackUrl?: string;
}

export function LessonPlayer({ title, durationSeconds = 420, videoPlaybackUrl }: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [playbackRate, setPlaybackRate] = React.useState(1);
  const [isMuted, setIsMuted] = React.useState(false);

  const totalDuration = durationSeconds || 420;
  const isLiveStreamUrl =
    Boolean(videoPlaybackUrl) &&
    !videoPlaybackUrl?.includes('demo-asset-id');

  // Simulate playback timer when playing in demo/preview mode
  React.useEffect(() => {
    if (isLiveStreamUrl) return;
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return prev + 1;
        });
      }, 1000 / playbackRate);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackRate, totalDuration, isLiveStreamUrl]);

  if (isLiveStreamUrl && videoPlaybackUrl) {
    return (
      <div className="w-full rounded-2xl border border-[#35251F] bg-[#1E1512] overflow-hidden shadow-2xl aspect-video">
        <video
          src={videoPlaybackUrl}
          controls
          playsInline
          preload="metadata"
          className="w-full h-full object-contain bg-black"
          aria-label={title}
        >
          Your browser does not support embedded video playback.
        </video>
      </div>
    );
  }

  const progressPercent = Math.min(100, (currentTime / totalDuration) * 100);

  function handleSeek(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    setCurrentTime(Math.floor(pos * totalDuration));
  }

  function cycleSpeed() {
    const speeds = [0.75, 1, 1.25, 1.5];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    setPlaybackRate(speeds[nextIdx]);
  }

  return (
    <div className="w-full rounded-2xl border border-[#35251F] bg-[#1E1512] text-[#F6F0E7] overflow-hidden shadow-2xl relative flex flex-col justify-between aspect-video">
      {/* Video Content Canvas Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center relative select-none">
        <div className="space-y-3 max-w-md">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-[#B96549] hover:bg-[#A5563D] text-[#F6F0E7] flex items-center justify-center mx-auto shadow-lg transition-transform hover:scale-105 active:scale-95"
            aria-label={isPlaying ? 'Pause lesson' : 'Play lesson'}
          >
            {isPlaying ? (
              <Pause className="h-8 w-8 fill-current" />
            ) : (
              <Play className="h-8 w-8 fill-current ml-1" />
            )}
          </button>
          <h4 className="text-base sm:text-lg font-serif font-bold text-[#F6F0E7] line-clamp-1">
            {title}
          </h4>
          <p className="text-xs text-[#DCC6AE]/80 font-sans">
            {isPlaying
              ? 'Streaming recorded video lesson'
              : 'Click to stream native Yorùbá pronunciation recording'}
          </p>
        </div>
      </div>

      {/* Media Player Controls Bar */}
      <div className="bg-[#120B09]/90 border-t border-[#35251F] p-3 sm:p-4 space-y-2 backdrop-blur-sm">
        {/* Seekable Scrubber Timeline */}
        <div
          onClick={handleSeek}
          className="w-full h-2 bg-[#35251F] hover:h-2.5 rounded-full cursor-pointer relative transition-all"
        >
          <div
            className="h-full bg-[#B96549] rounded-full relative"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md" />
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between text-xs text-[#DCC6AE]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="hover:text-white p-1 rounded"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            </button>

            <button
              onClick={() => setCurrentTime(0)}
              className="hover:text-white p-1 rounded"
              title="Restart from beginning"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="hover:text-white p-1 rounded"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-red-400" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <span className="font-mono text-[11px] text-[#DCC6AE]">
              {formatDuration(currentTime)} / {formatDuration(totalDuration)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={cycleSpeed}
              className="hover:text-white font-mono text-[11px] px-2 py-0.5 rounded border border-[#35251F] bg-[#1E1512]"
              title="Change playback speed"
            >
              {playbackRate}x
            </button>

            <span className="text-[10px] uppercase font-semibold text-[#B96549] hidden sm:inline">
              HD Adaptive
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
