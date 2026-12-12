import React from 'react';
import { Play, Pause, RotateCcw, Download, Sparkles, Sliders, Film, Wand2, Music } from 'lucide-react';

export const TimelineControls = ({
  scenes,
  currentSceneIndex,
  isPlaying,
  currentTime,
  totalDuration,
  colorPreset,
  motionType,
  isRecording,
  onPlayPause,
  onRestart,
  onSelectScene,
  onChangeColorPreset,
  onChangeMotionType,
  onExportVideo,
  onSeek
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0;

  return (
    <div className="control-deck">
      {/* Playback Control Bar */}
      <div className="playback-bar">
        <button
          className="btn-primary"
          onClick={onPlayPause}
          style={{ width: '120px', justifyContent: 'center' }}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
        </button>

        <button className="btn-secondary" onClick={onRestart} title="Replay Trailer">
          <RotateCcw size={16} />
        </button>

        <div className="time-display">
          {formatTime(currentTime)} / {formatTime(totalDuration)}
        </div>

        {/* Seek Track */}
        <div
          className="progress-track"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickPos = (e.clientX - rect.left) / rect.width;
            onSeek(clickPos * totalDuration);
          }}
        >
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Video Export Button */}
        <button
          className="btn-gold"
          onClick={onExportVideo}
          disabled={isRecording}
          style={{ opacity: isRecording ? 0.6 : 1 }}
        >
          <Download size={18} />
          <span>{isRecording ? 'RENDERING MP4...' : 'EXPORT CINEMATIC VIDEO'}</span>
        </button>
      </div>

      {/* Film Scenes Strip */}
      <div>
        <div className="timeline-strip-header">
          <div className="strip-title">
            <Film size={14} style={{ display: 'inline', marginRight: '6px', color: '#00f0ff' }} />
            MOVIE TRAILER TIMELINE ({scenes.length} SCENES)
          </div>
          <span style={{ fontSize: '0.75rem', color: '#8b949e', fontFamily: 'Space Grotesk' }}>
            CLICK SCENE TO PREVIEW & EDIT
          </span>
        </div>

        <div className="scenes-grid">
          {scenes.map((scene, index) => (
            <div
              key={scene.id}
              className={`scene-card ${index === currentSceneIndex ? 'active' : ''}`}
              onClick={() => onSelectScene(index)}
            >
              <img src={scene.imageUrl} alt={scene.title} className="scene-thumb-img" />
              <div className="scene-num-tag">SCENE {index + 1}</div>
              <div className="scene-card-label">{scene.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Preset Customization Toolbar */}
      <div className="preset-toolbar">
        {/* Color Grading Presets */}
        <div className="toolbar-group">
          <Sliders size={14} color="#ffb732" />
          <span className="group-label">COLOR LUT:</span>
          <button
            className={`preset-chip ${colorPreset === 'cyberpunk' ? 'active' : ''}`}
            onClick={() => onChangeColorPreset('cyberpunk')}
          >
            Cyberpunk Bio-Blue
          </button>
          <button
            className={`preset-chip ${colorPreset === 'orange_teal' ? 'active' : ''}`}
            onClick={() => onChangeColorPreset('orange_teal')}
          >
            Hollywood Orange & Teal
          </button>
          <button
            className={`preset-chip ${colorPreset === 'gold_heroic' ? 'active' : ''}`}
            onClick={() => onChangeColorPreset('gold_heroic')}
          >
            Golden Heroic
          </button>
          <button
            className={`preset-chip ${colorPreset === 'noir_monochrome' ? 'active' : ''}`}
            onClick={() => onChangeColorPreset('noir_monochrome')}
          >
            Film Noir
          </button>
        </div>

        {/* Camera Motion Styles */}
        <div className="toolbar-group">
          <Wand2 size={14} color="#00f0ff" />
          <span className="group-label">CAMERA MOTION:</span>
          <button
            className={`preset-chip ${motionType === 'zoom_in' ? 'active' : ''}`}
            onClick={() => onChangeMotionType('zoom_in')}
          >
            Slow Push-In
          </button>
          <button
            className={`preset-chip ${motionType === 'zoom_out' ? 'active' : ''}`}
            onClick={() => onChangeMotionType('zoom_out')}
          >
            Pull-Back Reveal
          </button>
          <button
            className={`preset-chip ${motionType === 'pan_right' ? 'active' : ''}`}
            onClick={() => onChangeMotionType('pan_right')}
          >
            Horizontal Pan
          </button>
          <button
            className={`preset-chip ${motionType === 'dolly_parallax' ? 'active' : ''}`}
            onClick={() => onChangeMotionType('dolly_parallax')}
          >
            3D Dolly Parallax
          </button>
        </div>
      </div>
    </div>
  );
};
