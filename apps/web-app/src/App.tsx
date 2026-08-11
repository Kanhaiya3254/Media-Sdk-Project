import { useEffect, useState } from "react";
import { useMedia } from "@repo/media-react";
import {
  Grid,
  Lightbox,
  ReelSwiper,
} from "@repo/media-ui-react";

type Photo = {
  id: number;
  photographer: string;
  alt?: string;
  src: {
    medium: string;
    large: string;
    original: string;
  };
};

type PexelsResponse = {
  photos: Photo[];
  page: number;
  per_page: number;
  total_results: number;
  next_page?: string;
};

const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

function App() {
  const media = useMedia(API_KEY);

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const loadCurated = async () => {
    try {
      setLoading(true);

      const data = (await media.curated()) as PexelsResponse;

      setPhotos(data.photos || []);
    } catch (error) {
      console.error("Failed to load photos:", error);
    } finally {
      setLoading(false);
    }
  };

  const searchPhotos = async () => {
    if (!query.trim()) {
      loadCurated();
      return;
    }

    try {
      setLoading(true);

      const data = (await media.search(query)) as PexelsResponse;

      setPhotos(data.photos || []);
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (media.status === "ready") {
      loadCurated();
    }
  }, [media.status]);

  const handleView = (photo: Photo) => {
    media.view(photo);
    setSelectedPhoto(photo);
  };

  const handleDownload = (photo: Photo) => {
    media.download(photo);
    window.open(photo.src.original, "_blank");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Media SDK Demo</h1>

      <p>
        Status: <strong>{media.status}</strong>
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px",
        }}
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchPhotos();
            }
          }}
          placeholder="Search photos..."
          style={{
            flex: 1,
            padding: "12px",
            fontSize: "16px",
          }}
        />

        <button onClick={searchPhotos}>
          Search
        </button>

        <button onClick={loadCurated}>
          Curated
        </button>
      </div>

      {loading && <p>Loading photos...</p>}

      {!loading && photos.length > 0 && (
        <Grid
          items={photos}
          renderItem={(photo) => (
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                background: "#eee",
              }}
            >
              <img
                src={photo.src.medium}
                alt={photo.alt || photo.photographer}
                onClick={() => handleView(photo)}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
              />

              <div style={{ padding: "10px" }}>
                <p>
                  Photo by {photo.photographer}
                </p>

                <button
                  onClick={() => handleDownload(photo)}
                >
                  Download
                </button>
              </div>
            </div>
          )}
        />
      )}

      {photos.length === 0 && !loading && (
        <p>No photos found.</p>
      )}

      <Lightbox
        isOpen={selectedPhoto !== null}
        src={selectedPhoto?.src.large || ""}
        alt={selectedPhoto?.alt || ""}
        onClose={() => setSelectedPhoto(null)}
      />

      {photos.length > 0 && (
        <section style={{ marginTop: "50px" }}>
          <h2>Reel Preview</h2>

          <div
            style={{
              height: "500px",
              maxWidth: "400px",
              margin: "auto",
            }}
          >
            <ReelSwiper
              items={photos}
              renderItem={(photo) => (
                <img
                  src={photo.src.large}
                  alt={photo.alt || ""}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              )}
              onActiveItemChange={(photo) => {
                media.view(photo);
              }}
            />
          </div>
        </section>
      )}
    </div>
  );
}

export default App;