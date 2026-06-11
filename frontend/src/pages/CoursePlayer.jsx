import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";
import Activity from "../components/Activity";

export default function CoursePlayer() {
  const { id } = useParams();
  const user = getUserFromToken();

  const [videos, setVideos] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await API.get(`/videos/course/${id}/${user.userId}`);

      setVideos(res.data);

      const firstUnlocked = res.data.find((v) => !v.locked);

      if (firstUnlocked) {
        setCurrentVideo(firstUnlocked);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getVideoStatus = (video) => {
    if (video.locked) return "locked";
    if (video.completed) return "completed";
    return "current";
  };

  const renderIcon = (video) => {
    const status = getVideoStatus(video);

    if (status === "completed") return "✔";
    if (status === "locked") return "🔒";
    return "▶";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* VIDEO PLAYER */}

        <div className="flex-1 p-8">
          {currentVideo && (
            <>
              <h2 className="text-2xl font-bold mb-4">{currentVideo.title}</h2>

              <div className="aspect-video mb-6">
                <iframe
                  className="w-full h-full rounded-lg"
                  src={currentVideo.url}
                  title="video"
                  allowFullScreen
                />
              </div>

              <Activity videoId={currentVideo.id} onPassed={fetchVideos} />
            </>
          )}
        </div>

        {/* SIDEBAR */}

        <div className="w-80 bg-white border-l p-6">
          <h3 className="text-xl font-bold mb-6">Videos del curso</h3>

          {videos.map((video, index) => {
            const status = getVideoStatus(video);

            return (
              <div
                key={video.id}
                onClick={() => {
                  if (!video.locked) {
                    setCurrentVideo(video);
                  }
                }}
                className={`flex items-center gap-3 p-3 mb-2 rounded cursor-pointer transition
                ${
                  video.locked
                    ? "bg-gray-200 text-gray-500"
                    : "hover:bg-blue-100"
                }`}
              >
                <span className="text-lg">{renderIcon(video)}</span>

                <span>
                  {index + 1}. {video.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
