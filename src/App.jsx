import React, { useState, useEffect, useRef } from 'react';

import { WidescreenTheater } from './components/WidescreenTheater';
import { TimelineControls } from './components/TimelineControls';
import { AIPromptAssistant } from './components/AIPromptAssistant';
import { cinematicAudio } from './utils/cinematicAudio';
import { VideoExporter } from './utils/videoExporter';

import { Film, Sparkles, Video, ShieldCheck, Zap } from 'lucide-react';
import './styles/main.css';

const INITIAL_SCENES = [
  {
    id: 's1',
    imageUrl: '/images/scene1_decode_life.jpg',
    title: 'DECODE LIFE',
    subtitle: 'The Genesis of Biological Data & Genomic Discovery',
    motion: 'zoom_in',
    duration: 5
  },
  {
    id: 's2',
    imageUrl: '/images/scene2_6_hours_of_innovation.jpg',
    title: '6 HOURS OF INNOVATION',
    subtitle: 'High-Octane BioHealth & Data Analytics Challenge',
    motion: 'dolly_parallax',
    duration: 5
  },
  {
    id: 's3',
    imageUrl: '/images/scene3_where_ideas_become_impact.jpg',
    title: 'WHERE IDEAS BECOME IMPACT',
    subtitle: 'Empowering Next-Gen Innovators & Bio-Engineers',
    motion: 'pan_right',
    duration: 5
  },
  {
    id: 's4',
    imageUrl: '/images/scene4_design_tomorrow.jpg',
    title: 'DESIGN TOMORROW',
    subtitle: 'Turn Biological Insights Into Real-World Solutions',
    motion: 'zoom_out',
    duration: 5
  },
  {
    id: 's5',
    imageUrl: '/images/scene5_bannari_amman_institute.jpg',
    title: 'PROUDLY HOSTED BY BANNARI AMMAN INSTITUTE OF TECHNOLOGY',
    subtitle: 'Bioinformatics and Data Analytics Community',
    motion: 'pan_left',
    duration: 5
  },
  {
    id: 's6',
    imageUrl: '/images/scene6_bionode26_launch.jpg',
    title: 'BIONODE \'26 - BIOHEALTH & DIGITAL INNOVATION',
    subtitle: 'The Flagship National Bio-Analytics Conclave',
    motion: 'zoom_in',
    duration: 5
  },
  {
    id: 's7',
    imageUrl: '/images/scene7_bionode26_details.jpg',
    title: 'REGISTRATIONS OPEN - REGISTER NOW!',
    subtitle: '22 September 2026 | Biotech Seminar Hall | 8:45 AM - 4:30 PM',
    motion: 'dolly_parallax',
    duration: 5
  }
];

export function App() {
  const [scenes, setScenes] = useState(INITIAL_SCENES);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [colorPreset, setColorPreset] = useState('cyberpunk');
  const [motionType, setMotionType] = useState('zoom_in');
  const [isRecording, setIsRecording] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);

  const totalDuration = scenes.reduce((acc, s) => acc + s.duration, 0);

  // References for animation timer
  const requestRef = useRef();
  const lastTimeRef = useRef();
  const videoExporterRef = useRef(null);

  // Synchronize Audio & Playback Clock
  useEffect(() => {
    if (!isPlaying) {
      cinematicAudio.stopAmbientTrack();
      return;
    }

    if (!isAudioMuted) {
      cinematicAudio.startAmbientTrack();
    }

    const animate = (time) => {
      if (lastTimeRef.current !== undefined) {
        const deltaTime = (time - lastTimeRef.current) / 1000;
        setCurrentTime((prevTime) => {
          const newTime = prevTime + deltaTime;

          if (newTime >= totalDuration) {
            // Loop back to start
            return 0;
          }
          return newTime;
        });
      }
      lastTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(requestRef.current);
      lastTimeRef.current = undefined;
    };
  }, [isPlaying, totalDuration, isAudioMuted]);

  // Compute Active Scene & Transition Progress
  let accumulatedTime = 0;
  let activeIndex = 0;
  let transitionProgress = 0;

  for (let i = 0; i < scenes.length; i++) {
    const sceneEnd = accumulatedTime + scenes[i].duration;
    if (currentTime >= accumulatedTime && currentTime < sceneEnd) {
      activeIndex = i;
      const sceneTime = currentTime - accumulatedTime;
      const transitionWindow = 1.0; // 1 second crossfade

      if (sceneTime > scenes[i].duration - transitionWindow && i < scenes.length - 1) {
        transitionProgress = (sceneTime - (scenes[i].duration - transitionWindow)) / transitionWindow;
      }
      break;
    }
    accumulatedTime = sceneEnd;
  }

  // Trigger Sound FX on scene switch
  useEffect(() => {
    if (activeIndex !== currentSceneIndex) {
      setCurrentSceneIndex(activeIndex);
      if (!isAudioMuted && isPlaying) {
        cinematicAudio.playRiserSwoosh();
        cinematicAudio.playBassBraam();
      }
    }
  }, [activeIndex, currentSceneIndex, isAudioMuted, isPlaying]);

  const currentScene = scenes[currentSceneIndex];
  const nextScene = scenes[(currentSceneIndex + 1) % scenes.length];

  // Playback Control Handlers
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setCurrentSceneIndex(0);
    setIsPlaying(true);
    if (!isAudioMuted) {
      cinematicAudio.playBassBraam();
    }
  };

  const handleSeek = (time) => {
    setCurrentTime(time);
  };

  const handleToggleAudio = () => {
    const newMuteState = !isAudioMuted;
    setIsAudioMuted(newMuteState);
    if (newMuteState) {
      cinematicAudio.stopAmbientTrack();
    } else if (isPlaying) {
      cinematicAudio.startAmbientTrack();
    }
  };

  const handleToggleFullscreen = () => {
    const frame = document.getElementById('cinema-theater-frame');
    if (frame) {
      if (!document.fullscreenElement) {
        frame.requestFullscreen().catch(err => console.error(err));
      } else {
        document.exitFullscreen();
      }
    }
  };

  // HD Video Export Trigger
  const handleExportVideo = async () => {
    const canvasElement = document.querySelector('.theater-canvas');
    if (!canvasElement) return;

    setIsRecording(true);
    setCurrentTime(0);
    setCurrentSceneIndex(0);
    setIsPlaying(true);

    const exporter = new VideoExporter(canvasElement);
    videoExporterRef.current = exporter;
    exporter.startRecording(60); // 60 FPS HD capture

    // Record for the full duration of the trailer
    setTimeout(async () => {
      await exporter.stopRecordingAndDownload('BIONODE26_Grand_Cinematic_Movie.webm');
      setIsRecording(false);
    }, (totalDuration + 0.5) * 1000);
  };

  return (
    <div>
      {/* Header */}
      <header className="app-header">
        <div className="brand-badge">
          <div className="brand-logo-icon">
            <Film size={22} color="#ffffff" />
          </div>
          <div>
            <div className="brand-title">BIONODE '26 CINEMA STUDIO</div>
            <div className="brand-subtitle">GRAND TIER MOVIE & VIDEO ENGINE</div>
          </div>
        </div>

        <div className="header-actions">
          <div className="cinema-badge" style={{ background: 'rgba(255, 183, 50, 0.1)', borderColor: 'var(--border-gold)' }}>
            <Zap size={14} color="#ffb732" />
            <span style={{ color: '#ffb732' }}>7 SCENES ACTIVE</span>
          </div>
          <button className="btn-primary" onClick={handleExportVideo} disabled={isRecording}>
            <Video size={16} />
            <span>{isRecording ? 'RECORDING...' : 'EXPORT MP4 / WEBM'}</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="main-container">
        {/* 21:9 Widescreen Cinema Theater */}
        <WidescreenTheater
          currentScene={currentScene}
          nextScene={nextScene}
          transitionProgress={transitionProgress}
          currentTime={currentTime}
          totalTime={totalDuration}
          sceneIndex={currentSceneIndex}
          totalScenes={scenes.length}
          colorPreset={colorPreset}
          motionType={motionType}
          isRecording={isRecording}
          isAudioMuted={isAudioMuted}
          onToggleAudio={handleToggleAudio}
          onToggleFullscreen={handleToggleFullscreen}
        />

        {/* Timeline & Scrubber Controls */}
        <TimelineControls
          scenes={scenes}
          currentSceneIndex={currentSceneIndex}
          isPlaying={isPlaying}
          currentTime={currentTime}
          totalDuration={totalDuration}
          colorPreset={colorPreset}
          motionType={motionType}
          isRecording={isRecording}
          onPlayPause={handlePlayPause}
          onRestart={handleRestart}
          onSelectScene={(idx) => {
            let t = 0;
            for (let i = 0; i < idx; i++) t += scenes[i].duration;
            setCurrentTime(t);
            setCurrentSceneIndex(idx);
          }}
          onChangeColorPreset={setColorPreset}
          onChangeMotionType={setMotionType}
          onExportVideo={handleExportVideo}
          onSeek={handleSeek}
        />

        {/* AI Image-to-Video Prompt Assistant */}
        <AIPromptAssistant currentScene={currentScene} />
      </main>
    </div>
  );
}

export default App;
