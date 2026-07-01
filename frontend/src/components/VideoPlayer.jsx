import { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

export default function VideoPlayer({ videoUrl, title }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="card">
      <div className="bg-black rounded-lg overflow-hidden relative group">
        {/* Video */}
        <video
          src={videoUrl}
          className="w-full aspect-video bg-black"
          controls
          autoPlay={false}
        />

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <h2 className="text-white font-bold text-lg">{title}</h2>
        </div>
      </div>

      {/* Video Info */}
      <div className="mt-4">
        <p className="text-gray-600">
          Mira este video y completa la actividad para continuar.
        </p>
      </div>
    </div>
  );
}
