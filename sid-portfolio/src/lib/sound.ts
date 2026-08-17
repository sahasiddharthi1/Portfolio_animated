const ctxPromise: Record<string, Promise<number>> = {};

async function findSoundOffset(src: string, threshold = 0.012): Promise<number> {
  const res = await fetch(src);
  const buf = await res.arrayBuffer();
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new Ctx();
  try {
    const decoded = await ctx.decodeAudioData(buf);
    const data = decoded.getChannelData(0);
    const sr = decoded.sampleRate;
    let first = 0;
    for (let i = 0; i < data.length; i++) {
      if (Math.abs(data[i]) > threshold) {
        first = i;
        break;
      }
    }
    return first / sr;
  } finally {
    ctx.close().catch(() => {});
  }
}

function getOffset(src: string): Promise<number> {
  if (!ctxPromise[src]) {
    ctxPromise[src] = findSoundOffset(src);
  }
  return ctxPromise[src];
}

export function playCropped(src: string, duration?: number, volume?: number) {
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = volume ?? 1;
  getOffset(src).then((offset) => {
    audio.currentTime = offset;
    audio.play().catch(() => {});
    if (duration) {
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, duration * 1000);
    }
  });
  return audio;
}

export function warmSound(src: string) {
  getOffset(src).catch(() => {});
}
