"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

const worksData = [
  { id: 1, videoUrl: "/videos/reel1.mp4" },
  { id: 2, videoUrl: "/videos/reel2.mp4" },
  { id: 3, videoUrl: "/videos/reel3.mp4" },
  { id: 4, videoUrl: "/videos/reel4.mp4" },
  { id: 5, videoUrl: "/videos/reel5.mp4" },
  { id: 6, videoUrl: "/videos/reel6.mp4" },
  { id: 7, videoUrl: "/videos/reel7.mp4" },
  { id: 8, videoUrl: "/videos/reel8.mp4" },
];

const horizontalVideosData = [
  { id: 9, videoUrl: "/videos/horizontal1.mp4" },
  { id: 10, videoUrl: "/videos/horizontal2.mp4" },
  { id: 11, videoUrl: "/videos/horizontal3.mp4" },
  { id: 12, videoUrl: "/videos/horizontal4.mp4" },
];

function VideoCard({
  videoUrl,
  index,
  className = "flex-shrink-0 w-[260px] sm:w-[300px] aspect-[9/16] snap-start",
}: {
  videoUrl: string;
  index: number;
  className?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      // Pause all other video elements on the page
      const allVideos = document.querySelectorAll("video");
      allVideos.forEach((vid) => {
        if (vid !== videoRef.current) {
          vid.pause();
        }
      });
      videoRef.current.play().catch((err) => console.log(err));
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative rounded-2xl border border-white/10 bg-white/5 overflow-hidden backdrop-blur-sm hover:border-white/20 transition-all duration-300 ${className}`}
    >
      <video
        ref={videoRef}
        src={`${videoUrl}#t=0.001`}
        className="w-full h-full object-cover cursor-pointer"
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        onPlay={handlePlay}
        onPause={handlePause}
        onClick={togglePlay}
      />

      {/* Control Overlay */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex flex-col justify-between p-4 pointer-events-none">
        {/* Top Right: Sound Button */}
        <div className="flex justify-end pointer-events-auto">
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/15 text-white transition-all shadow-lg active:scale-95"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              // Muted Icon
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6L4.5 9H1.5v6h3l4.5 3.75V5.25z" />
              </svg>
            ) : (
              // Unmuted Icon
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
              </svg>
            )}
          </button>
        </div>

        {/* Center: Play/Pause Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-md flex items-center justify-center border border-white/30 text-white transition-all shadow-lg active:scale-95 group-hover:scale-105 duration-300 pointer-events-auto"
          >
            {isPlaying ? (
              // Pause Icon
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              // Play Icon
              <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Works() {
  return (
    <section className="min-h-screen bg-[#121212] py-24 px-8 md:px-24 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Reels Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Creative Projects</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Across multiple styles, brands, and visual stories.
          </p>
        </motion.div>

        {/* Reels Horizontal Scroll Container */}
        <div className="relative mb-28">
          {/* Premium edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar px-4">
            {worksData.map((work, index) => (
              <VideoCard key={work.id} videoUrl={work.videoUrl} index={index} />
            ))}
          </div>
        </div>

        {/* Landscape Videos Section (16:9 - 2x2 Grid) */}
        <div className="border-t border-white/5 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">About Me</h3>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Creative video editor with experience across multiple styles and industries, focused on cinematic visuals, storytelling, and edits that feel modern, engaging, and impactful.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
            {horizontalVideosData.map((video, index) => (
              <VideoCard
                key={video.id}
                videoUrl={video.videoUrl}
                index={index}
                className="w-full aspect-[16/9]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
