const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

// Extracts the video ID from the common YouTube URL formats:
// youtube.com/watch?v=ID, youtu.be/ID, youtube.com/shorts/ID, /embed/ID, /live/ID
export const getYouTubeVideoId = (url?: string): string | null => {
  if (!url) return null;

  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^(www\.|m\.)/, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = parsed.pathname.split("/")[1];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const [section, pathId] = parsed.pathname.split("/").slice(1);
    id =
      section === "watch"
        ? parsed.searchParams.get("v")
        : ["shorts", "embed", "live"].includes(section)
          ? pathId
          : null;
  }

  return id && YOUTUBE_ID.test(id) ? id : null;
};

export const getYouTubeEmbedUrl = (url?: string): string | null => {
  const id = getYouTubeVideoId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
};
