import React, { useState } from 'react';
import { Sparkles, Copy, Check, Clapperboard, Layers } from 'lucide-react';

export const AIPromptAssistant = ({ currentScene }) => {
  const [copied, setCopied] = useState(false);
  const [selectedModel, setSelectedModel] = useState('runway_gen3');

  const generatePrompt = () => {
    if (!currentScene) return '';

    const baseTitle = currentScene.title || '';
    const baseSub = currentScene.subtitle || '';

    switch (selectedModel) {
      case 'runway_gen3':
        return `[Camera: Slow forward push-in, 35mm anamorphic lens] Cinematic sci-fi teaser of "${baseTitle}". Microscopic DNA helix double strands rotating with glowing bio-luminescent cyan nodes, floating energy particles, high contrast blue and gold lighting, volumetric atmosphere, hyper-detailed 8k film quality, 24fps --ar 21:9 --motion 4`;
      case 'luma_dream_machine':
        return `Dramatic sweeping drone shot into glowing futuristic laboratory hologram displaying "${baseTitle} - ${baseSub}". Volumetric blue light beams radiating from biological structures, cinematic depth of field, photorealistic, 4k 60fps movie teaser style`;
      case 'kling_ai':
        return `High speed cinematic camera motion, glowing bio-tech interface revealing text "${baseTitle}". DNA helix twisting with gold light leaks, futuristic Bannari Amman Institute bio-analytics center ambient background, anamorphic lens flare, photorealistic 8k render`;
      default:
        return `Cinematic camera zoom into "${baseTitle}". Bio-luminescent particle effects, 2.39:1 anamorphic ratio, film grain, gold and cyan lighting`;
    }
  };

  const promptText = generatePrompt();

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ai-drawer">
      <div className="ai-header">
        <Sparkles size={20} color="#ffb732" />
        <div>
          <div className="ai-title">AI IMAGE-TO-VIDEO PROMPT GENERATOR</div>
          <div style={{ fontSize: '0.78rem', color: '#8b949e', fontFamily: 'Space Grotesk' }}>
            GENERATE READY-TO-USE PROMPTS FOR RUNWAY GEN-3, LUMA, KLING & SORA
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.75rem' }}>
        <button
          className={`preset-chip ${selectedModel === 'runway_gen3' ? 'active' : ''}`}
          onClick={() => setSelectedModel('runway_gen3')}
        >
          Runway Gen-3 Alpha
        </button>
        <button
          className={`preset-chip ${selectedModel === 'luma_dream_machine' ? 'active' : ''}`}
          onClick={() => setSelectedModel('luma_dream_machine')}
        >
          Luma Dream Machine
        </button>
        <button
          className={`preset-chip ${selectedModel === 'kling_ai' ? 'active' : ''}`}
          onClick={() => setSelectedModel('kling_ai')}
        >
          Kling AI / Sora
        </button>
      </div>

      <div className="prompt-box">
        {promptText}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
        <button className="btn-secondary" onClick={handleCopy} style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}>
          {copied ? <Check size={14} color="#00f0ff" /> : <Copy size={14} />}
          <span>{copied ? 'PROMPT COPIED!' : 'COPY PROMPT'}</span>
        </button>
      </div>
    </div>
  );
};
