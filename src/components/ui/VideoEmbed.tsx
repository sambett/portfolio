'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

interface VideoEmbedProps {
  embedUrl: string;
  title: string;
  className?: string;
}

/** Public watch link (youtu.be) for a YouTube embed URL, or null if it isn't one. */
export function getYouTubeWatchUrl(embedUrl: string): string | null {
  const id = getYouTubeId(embedUrl);
  return id ? `https://youtu.be/${id}` : null;
}

function getYouTubeId(embedUrl: string): string | null {
  const match = embedUrl.match(/\/embed\/([^/?]+)/);
  return match ? match[1] : null;
}

export default function VideoEmbed({ embedUrl, title, className = '' }: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = getYouTubeId(embedUrl);

  return (
    <div
      className={`relative aspect-video rounded-xl overflow-hidden border border-gray-800 shadow-sm bg-black ${className}`}
    >
      {isPlaying ? (
        <iframe
          src={`${embedUrl}?autoplay=1`}
          title={title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(true);
          }}
          className="group absolute inset-0 w-full h-full focus-ring"
          aria-label={`Play video: ${title}`}
        >
          {videoId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover"
            />
          )}
          <span className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-150 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center shadow-lg transition-transform duration-150 group-hover:scale-110">
              <Play className="w-6 h-6 text-gray-900 fill-current ml-0.5" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
