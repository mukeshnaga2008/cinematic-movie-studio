import React from 'react';
import { CinematicCanvas } from './CinematicCanvas';
import { Volume2, VolumeX, Maximize2, Video, Film, Sparkles } from 'lucide-react';

export const WidescreenTheater = ({
  currentScene,
  nextScene,
  transitionProgress,
  currentTime,
  totalTime,
  sceneIndex,
  totalScenes,
  colorPreset,
  motionType,
  isRecording,
  isAudioMuted,
  onToggleAudio,
  onToggleFullscreen,
  canvasRef
}) => {
  return (
    <div className="theater-wrapper" id="cinema-theater-frame">
      <div className="aspect-21-9">
        {/* Cinematic Canvas Engine */}
        <CinematicCanvas
          currentScene={currentScene}
          nextScene={nextScene}
          transitionProgress={transitionProgress}
          colorPreset={colorPreset}
          motionType={motionType}
          currentTime={currentTime}
        />

        {/* Film Grain & Lens Flare Polish */}
        <div className="film-grain" />
        <div className={`lens-flare-effect ${transitionProgress > 0.1 && transitionProgress < 0.9 ? 'active' : ''}`} />

        {/* 21:9 Anamorphic Widescreen Letterbox Bars */}
        <div className="letterbox-top" />
        <div className="letterbox-bottom" />

        {/* Cinema Overlay Controls & Badges */}
        <div className="cinema-overlay">
          {/* Top Bar Info */}
          <div className="cinema-top-bar">
            <div className="cinema-badge">
              <Film size={14} color="#00f0ff" />
              <span>SCENE {sceneIndex + 1} / {totalScenes}</span>
              <span style={{ color: 'rgba(255,255,255,0.3)', margin: '0 4px' }}>|</span>
              <span style={{ color: '#ffb732' }}>2.39:1 ANAMORPHIC</span>
            </div>

            {isRecording && (
              <div className="cinema-badge" style={{ borderColor: 'rgba(255, 59, 48, 0.4)', color: '#ff3b30' }}>
                <div className="rec-dot" />
                <span>EXPORTING HD VIDEO...</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className="cinema-badge"
                style={{ cursor: 'pointer', background: isAudioMuted ? 'rgba(255,59,48,0.2)' : 'rgba(0,0,0,0.65)' }}
                onClick={onToggleAudio}
                title="Toggle Cinematic Audio score"
              >
                {isAudioMuted ? <VolumeX size={14} color="#ff3b30" /> : <Volume2 size={14} color="#00f0ff" />}
                <span>{isAudioMuted ? 'MUTED' : 'AUDIO SCORE'}</span>
              </button>

              <button
                className="cinema-badge"
                style={{ cursor: 'pointer' }}
                onClick={onToggleFullscreen}
                title="Toggle Widescreen Fullscreen"
              >
                <Maximize2 size={14} color="#00f0ff" />
              </button>
            </div>
          </div>

          {/* Lower Third Title Caption */}
          {currentScene && (
            <div className="lower-third-container" key={currentScene.id}>
              <div className="scene-title-caption">
                {currentScene.title}
              </div>
              {currentScene.subtitle && (
                <div className="scene-sub-caption">
                  {currentScene.subtitle}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
