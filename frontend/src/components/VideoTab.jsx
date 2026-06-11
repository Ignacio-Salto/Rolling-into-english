import ActivityBuilder from "./ActivityBuilder";

export default function VideoTab({ video, updateVideo }) {
  const setActivity = (activity) => {
    updateVideo({ ...video, activity });
  };

  return (
    <div className="border p-4 rounded mb-6">
      <input
        className="border p-2 w-full mb-2"
        placeholder="Título del video"
        value={video.title}
        onChange={(e) => updateVideo({ ...video, title: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-4"
        placeholder="URL"
        value={video.url}
        onChange={(e) => updateVideo({ ...video, url: e.target.value })}
      />

      <ActivityBuilder activity={video.activity} setActivity={setActivity} />
    </div>
  );
}
