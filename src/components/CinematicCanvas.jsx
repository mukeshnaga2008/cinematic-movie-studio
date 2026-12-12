import React, { useEffect, useRef } from 'react';

export const CinematicCanvas = ({
  currentScene,
  nextScene,
  transitionProgress, // 0 to 1 during scene switch
  motionType = 'zoom_in',
  colorPreset = 'cyberpunk',
  speedMultiplier = 1,
  isPlaying = true,
  currentTime = 0,
  sceneDuration = 5
}) => {
  const canvasRef = useRef(null);
  const imageCacheRef = useRef({});
  const particlesRef = useRef([]);

  // Preload images into cache
  useEffect(() => {
    if (currentScene && currentScene.imageUrl && !imageCacheRef.current[currentScene.imageUrl]) {
      const img = new Image();
      img.src = currentScene.imageUrl;
      img.onload = () => {
        imageCacheRef.current[currentScene.imageUrl] = img;
      };
    }
    if (nextScene && nextScene.imageUrl && !imageCacheRef.current[nextScene.imageUrl]) {
      const img = new Image();
      img.src = nextScene.imageUrl;
      img.onload = () => {
        imageCacheRef.current[nextScene.imageUrl] = img;
      };
    }
  }, [currentScene, nextScene]);

  // Generate Bio-Particles
  useEffect(() => {
    const particles = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * 1920,
        y: Math.random() * 1080,
        radius: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: -Math.random() * 0.6 - 0.2,
        alpha: Math.random() * 0.7 + 0.2,
        pulseSpeed: Math.random() * 0.03 + 0.01
      });
    }
    particlesRef.current = particles;
  }, []);

  // Main 60FPS Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Clear canvas
      ctx.fillStyle = '#040508';
      ctx.fillRect(0, 0, width, height);

      // Current scene progress (0.0 to 1.0 within scene duration)
      const sceneProgress = Math.min(1, Math.max(0, (currentTime % sceneDuration) / sceneDuration));

      // 1. Draw Current Image with Camera Motion
      if (currentScene && imageCacheRef.current[currentScene.imageUrl]) {
        const img = imageCacheRef.current[currentScene.imageUrl];
        drawSceneWithMotion(ctx, img, width, height, sceneProgress, currentScene.motion || motionType);
      }

      // 2. Draw Next Image if transitioning (Crossfade)
      if (transitionProgress > 0 && nextScene && imageCacheRef.current[nextScene.imageUrl]) {
        const nextImg = imageCacheRef.current[nextScene.imageUrl];
        ctx.save();
        ctx.globalAlpha = transitionProgress;
        drawSceneWithMotion(ctx, nextImg, width, height, 0.05, nextScene.motion || 'zoom_in');
        ctx.restore();
      }

      // 3. Draw Bio-Particle Energy Overlay
      drawParticles(ctx, width, height, sceneProgress);

      // 4. Apply Cinematic Color LUT / Atmosphere Filter
      applyColorGrading(ctx, width, height, colorPreset);

      // 5. Apply Vignette & Widescreen Polish
      drawVignette(ctx, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [currentScene, nextScene, transitionProgress, motionType, colorPreset, currentTime, sceneDuration]);

  // Helper: Camera Motion Engine (Ken Burns, Pan, Tilt, Dolly Zoom)
  const drawSceneWithMotion = (ctx, img, width, height, progress, type) => {
    ctx.save();

    let scale = 1.0;
    let translateX = 0;
    let translateY = 0;
    let rotate = 0;

    switch (type) {
      case 'zoom_in':
        // Smooth push-in from 1.0 to 1.18
        scale = 1.0 + progress * 0.18;
        translateX = (1 - scale) * (width / 2);
        translateY = (1 - scale) * (height / 2);
        break;
      case 'zoom_out':
        // Pull back from 1.20 to 1.02
        scale = 1.20 - progress * 0.18;
        translateX = (1 - scale) * (width / 2);
        translateY = (1 - scale) * (height / 2);
        break;
      case 'pan_right':
        // Glide from left to right with slight scale
        scale = 1.10;
        translateX = -width * 0.06 + progress * (width * 0.1);
        translateY = (1 - scale) * (height / 2);
        break;
      case 'pan_left':
        // Glide from right to left
        scale = 1.10;
        translateX = width * 0.04 - progress * (width * 0.08);
        translateY = (1 - scale) * (height / 2);
        break;
      case 'dolly_parallax':
        // Dolly zoom effect + slight 3D perspective shift
        scale = 1.05 + Math.sin(progress * Math.PI) * 0.08;
        translateX = Math.cos(progress * Math.PI * 0.5) * 20 - 10;
        translateY = Math.sin(progress * Math.PI * 0.5) * 15 - 8;
        break;
      case 'orbit_tilt':
        scale = 1.12;
        rotate = (progress - 0.5) * 0.02; // slight 1 degree tilt
        translateX = (1 - scale) * (width / 2);
        translateY = (1 - scale) * (height / 2);
        break;
      default:
        scale = 1.0 + progress * 0.12;
        translateX = (1 - scale) * (width / 2);
        translateY = (1 - scale) * (height / 2);
    }

    ctx.translate(width / 2, height / 2);
    ctx.rotate(rotate);
    ctx.translate(-width / 2 + translateX, -height / 2 + translateY);

    // Maintain aspect ratio cover fill
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      drawHeight = height * scale;
      drawWidth = drawHeight * imgRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = width * scale;
      drawHeight = drawWidth / imgRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  };

  // Helper: Animated Floating Bio-Particles
  const drawParticles = (ctx, width, height, sceneProgress) => {
    ctx.save();
    const particles = particlesRef.current;
    
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha += Math.sin(sceneProgress * Math.PI * 4) * p.pulseSpeed;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 240, 255, ${Math.max(0.1, Math.min(0.8, p.alpha))})`;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 8;
      ctx.fill();
    });

    ctx.restore();
  };

  // Helper: Color LUT Shaders & Atmospheric Presets
  const applyColorGrading = (ctx, width, height, preset) => {
    ctx.save();
    switch (preset) {
      case 'cyberpunk':
        // High contrast teal & cyan highlights, deep dark shadows
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = 'rgba(0, 210, 255, 0.08)';
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = 'color-burn';
        ctx.fillStyle = 'rgba(10, 15, 30, 0.15)';
        ctx.fillRect(0, 0, width, height);
        break;
      case 'orange_teal':
        // Classic Hollywood Anamorphic Teal & Gold
        ctx.globalCompositeOperation = 'color-dose';
        ctx.fillStyle = 'rgba(255, 170, 0, 0.06)';
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = 'rgba(0, 80, 120, 0.12)';
        ctx.fillRect(0, 0, width, height);
        break;
      case 'gold_heroic':
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = 'rgba(255, 190, 80, 0.12)';
        ctx.fillRect(0, 0, width, height);
        break;
      case 'noir_monochrome':
        ctx.globalCompositeOperation = 'saturation';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.fillRect(0, 0, width, height);
        break;
      default:
        break;
    }
    ctx.restore();
  };

  // Helper: Cinema Vignette
  const drawVignette = (ctx, width, height) => {
    ctx.save();
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, height * 0.4,
      width / 2, height / 2, width * 0.75
    );
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(0.7, 'rgba(0,0,0,0.3)');
    gradient.addColorStop(1, 'rgba(0,0,0,0.85)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  };

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      className="theater-canvas"
    />
  );
};
