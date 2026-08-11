import { PexelsClient } from "../api/pexelsClient";
import { EventEmitter } from "../events/emitter";

export class MediaCore {
  private client: PexelsClient;
  private emitter = new EventEmitter();

  constructor(apiKey: string) {
    this.client = new PexelsClient(apiKey);
  }

  search(query: string, page?: number) {
    return this.client.search(query, page);
  }

  curated(page?: number) {
    return this.client.curated(page);
  }

  viewItem(item: any) {
    this.emitter.emit("view", item);
  }

  downloadItem(item: any) {
    this.emitter.emit("download", item);
  }

  on(event: "view" | "download", cb: (data: any) => void) {
    this.emitter.subscribe(event, cb);
  }
}