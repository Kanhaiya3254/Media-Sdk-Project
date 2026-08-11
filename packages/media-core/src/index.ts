type MediaEvent = "view" | "download";

type Listener = (data: any) => void;

class EventEmitter {
  private listeners: Record<MediaEvent, Listener[]> = {
    view: [],
    download: [],
  };

  on(event: MediaEvent, cb: Listener) {
    this.listeners[event].push(cb);
  }

  off(event: MediaEvent, cb: Listener) {
    this.listeners[event] = this.listeners[event].filter(
      (l) => l !== cb
    );
  }

  emit(event: MediaEvent, data: any) {
    this.listeners[event].forEach((cb) => cb(data));
  }
}

export class MediaCore {
  private apiKey: string = "";
  private emitter = new EventEmitter();
  private cache = new Map<string, any>();

  init(apiKey: string) {
    this.apiKey = apiKey;
  }

  on(event: MediaEvent, cb: Listener) {
    this.emitter.on(event, cb);
  }

  off(event: MediaEvent, cb: Listener) {
    this.emitter.off(event, cb);
  }

  private async fetchData(url: string) {
    if (this.cache.has(url)) {
      return this.cache.get(url);
    }

    const res = await fetch(url, {
      headers: {
        Authorization: this.apiKey,
      },
    });

    if (!res.ok) {
      throw new Error("API error");
    }

    const data = await res.json();
    this.cache.set(url, data);
    return data;
  }

  async search(query: string) {
    return this.fetchData(
      `https://api.pexels.com/v1/search?query=${query}&per_page=10`
    );
  }

  async curated() {
    return this.fetchData(
      `https://api.pexels.com/v1/curated?per_page=10`
    );
  }

  view(item: any) {
    this.emitter.emit("view", item);
    console.log("Viewed:", item);
  }

  download(item: any) {
    this.emitter.emit("download", item);
    console.log("Downloaded:", item);
  }
}