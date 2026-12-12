// In-Browser Video Export Engine using HTML5 Canvas Stream & MediaRecorder

export class VideoExporter {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.isRecording = false;
  }

  startRecording(fps = 60) {
    if (!this.canvas) return false;
    
    this.recordedChunks = [];
    const stream = this.canvas.captureStream(fps);

    // Try WebM with H264 or VP9 codecs
    const mimeTypes = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4'
    ];

    let selectedMime = mimeTypes.find(type => MediaRecorder.isTypeSupported(type)) || '';

    const options = {
      mimeType: selectedMime,
      videoBitsPerSecond: 12000000 // 12 Mbps HD quality
    };

    try {
      this.mediaRecorder = new MediaRecorder(stream, options);
    } catch (e) {
      console.warn("Fallback to default MediaRecorder options", e);
      this.mediaRecorder = new MediaRecorder(stream);
    }

    this.mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        this.recordedChunks.push(event.data);
      }
    };

    this.mediaRecorder.start(100); // chunk every 100ms
    this.isRecording = true;
    return true;
  }

  stopRecordingAndDownload(filename = 'BIONODE26_Cinematic_Movie.webm') {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve(null);
        return;
      }

      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.recordedChunks, { type: this.mediaRecorder.mimeType || 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 100);

        this.isRecording = false;
        resolve(url);
      };

      this.mediaRecorder.stop();
    });
  }
}
