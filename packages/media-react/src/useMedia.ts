import { useEffect, useRef, useState } from "react";
import { MediaCore } from "@repo/media-core";

export function useMedia(apiKey: string) {
  const mediaRef = useRef<MediaCore | null>(null);
  const [status, setStatus] = useState("idle");

  if (!mediaRef.current) {
    mediaRef.current = new MediaCore();
  }

  const media = mediaRef.current;

  useEffect(() => {
    media.init(apiKey);
    setStatus("ready");

    const handleView = (item: any) => {
      console.log("view event", item);
    };

    media.on("view", handleView);

    return () => {
      media.off("view", handleView);
    };
  }, [apiKey, media]);

  return {
    status,
    search: media.search.bind(media),
    curated: media.curated.bind(media),
    view: media.view.bind(media),
    download: media.download.bind(media),
  };
}
