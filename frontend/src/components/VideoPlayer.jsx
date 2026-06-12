import { useState } from "react";

export default function VideoPlayer({ videoUrl, title, onActivityComplete }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="aspect-video bg-black flex items-center justify-center">
        <video
          src={videoUrl}
          controls
          className="w-full h-full"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
      <div className="p-4 bg-gray-800 text-white">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
      </div>
    </div>
  );
}
