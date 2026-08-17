import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

export interface MusicPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  coverArt: string;
  autoPlay?: boolean;
}

export function MusicPlayer({
  className,
  src,
  coverArt,
  autoPlay = false,
  ...props
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const getYoutubeId = (url: string) => {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/
    );
    return match ? match[1] : null;
  };

  const getSpotifyId = (url: string) => {
    const match = url.match(/spotify\.com\/track\/([^?/]+)/) || url.match(/spotify:track:([\w]+)/);
    return match ? match[1] : null;
  };

  const youtubeId = src ? getYoutubeId(src) : null;
  const spotifyId = src ? getSpotifyId(src) : null;

  useEffect(() => {
    if (!src || spotifyId) return;
    if (isPlaying) {
      if (youtubeId && iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "playVideo", args: [] }),
          "*"
        );
      } else {
        audioRef.current?.play().catch(() => setIsPlaying(false));
      }
    } else {
      if (youtubeId && iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
          "*"
        );
      } else {
        audioRef.current?.pause();
      }
    }
  }, [isPlaying, youtubeId, spotifyId, src]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className={`relative inline-flex flex-col items-center ${className ?? ""}`}
      {...props}
    >
      {spotifyId ? (
        <div className={`${isPlaying ? "" : "hidden"}`}>
          <iframe
            className="rounded-lg"
            src={`https://open.spotify.com/embed/track/${spotifyId}`}
            width="300"
            height="80"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Song"
          />
        </div>
      ) : youtubeId ? (
        <iframe
          ref={iframeRef}
          className="hidden"
          src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=${
            autoPlay ? 1 : 0
          }&controls=0`}
          allow="autoplay"
        />
      ) : (
        <audio
          ref={audioRef}
          src={src}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}

      <div
        className="relative cursor-pointer select-none h-80 w-80 md:h-[23rem] md:w-[23rem]"
        onClick={togglePlay}
        title={isPlaying ? "Pause" : "Play"}
      >
        {/* Tonearm */}
        <motion.div
          className="absolute z-20 top-[-5%] right-[-10%] sm:top-[-8%] sm:right-[-15%] origin-top-right w-[60%] h-[15%] pointer-events-none"
          initial={{ rotate: 10 }}
          animate={{ rotate: isPlaying ? -20 : 10 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Tonearm base */}
          <div className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-400 border-4 border-blue-200 shadow-md transform translate-x-1/2 -translate-y-1/2 z-10" />
          {/* Tonearm stick & Needle */}
          <div className="absolute top-0 right-[10px] sm:right-[15px] w-[90%] h-2 md:h-3 bg-blue-400 rounded-full origin-right -rotate-12 shadow-sm flex items-center justify-start">
            {/* Needle */}
            <div className="w-4 h-4 md:w-5 md:h-5 bg-blue-300 rounded-full shadow-md transform -translate-x-1/2" />
          </div>
        </motion.div>

        {/* Record Disc */}
        <motion.div
          className="relative w-full h-full rounded-full border-4 sm:border-8 border-blue-300/20 shadow-xl overflow-hidden shadow-blue-950/60 bg-[#071428]"
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{
            duration: isPlaying ? 4 : 0,
            ease: "linear",
            repeat: isPlaying ? Infinity : 0,
          }}
        >
          {/* Album Cover Background */}
          <div
            className="absolute inset-0 opacity-90 transition-opacity"
            style={{
              backgroundImage: `url(${coverArt})`,
              backgroundSize: "cover",
              backgroundPosition: "50% 15%",
              backgroundRepeat: "no-repeat",
            }}
          />

          {/* Grooves Overlay (Multiple dark gradient rings) */}
          <div
            className="absolute inset-0 rounded-full border border-blue-950/20"
            style={{
              background:
                "radial-gradient(circle, transparent 20%, rgba(8,26,58,0.45) 21%, transparent 22%, transparent 35%, rgba(8,26,58,0.5) 36%, transparent 37%, transparent 50%, rgba(8,26,58,0.35) 51%, transparent 52%, transparent 65%, rgba(8,26,58,0.6) 66%, transparent 67%, transparent 80%, rgba(8,26,58,0.4) 81%, transparent 82%)",
            }}
          />

          {/* Glare effect */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 40%, transparent 60%, rgba(96,165,250,0.25) 100%)",
            }}
          />

          {/* Center Hole and Label Area */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/5 h-1/5 rounded-full bg-blue-900/90 border border-blue-700 shadow-inner flex items-center justify-center">
            {/* The very center pin hole */}
            <div className="w-3 h-3 md:w-4 md:h-4 bg-blue-200/80 rounded-full shadow-inner border border-blue-950/50" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}