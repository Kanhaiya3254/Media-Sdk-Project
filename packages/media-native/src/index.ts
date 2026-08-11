import { MediaCore } from "@repo/media-core";

export class MediaNative {
  private readonly core: MediaCore;

  constructor() {
    this.core = new MediaCore();
  }

  getCore(): MediaCore {
    return this.core;
  }

  init(apiKey: string): void {
    this.core.init(apiKey);
  }

  on(
    event: "download" | "view",
    listener: (...args: any[]) => void
  ) {
    return this.core.on(event, listener);
  }

  off(
    event: "download" | "view",
    listener: (...args: any[]) => void
  ) {
    return this.core.off(event, listener);
  }
}

export default MediaNative;