type EventType = "view" | "download";

type Listener = (payload: any) => void;

export class EventEmitter {
  private listeners: Record<EventType, Listener[]> = {
    view: [],
    download: [],
  };

  subscribe(event: EventType, cb: Listener) {
    this.listeners[event].push(cb);
  }

  unsubscribe(event: EventType, cb: Listener) {
    this.listeners[event] = this.listeners[event].filter(l => l !== cb);
  }

  emit(event: EventType, payload: any) {
    console.log(`[EVENT]: ${event}`, payload);
    this.listeners[event].forEach(cb => cb(payload));
  }
}