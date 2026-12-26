declare global {
  interface Window {
    /** Missing when the visitor blocks it, and on every preview. */
    umami?: { track: (eventName: string) => void };
  }
}

export function recordEvent(eventName: string): void {
  window.umami?.track(eventName);
}
