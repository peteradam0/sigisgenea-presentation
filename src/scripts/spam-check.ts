const scriptUrl =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const maxWaitInMilliseconds = 30_000;

interface Turnstile {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      language: string;
      callback: (token: string) => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;

/** Loaded only when someone uses a form, so other visitors never contact it. */
export function loadSpamCheck(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("The spam check did not start"));
    };
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(new Error("The spam check could not be loaded"));
    };
    document.head.append(script);
  });
  return loading;
}

/** Each token works once, so every attempt to send asks for a new one. */
export async function requestToken(
  container: HTMLElement,
  siteKey: string,
): Promise<string> {
  const turnstile = await loadSpamCheck();
  let widgetId: string | undefined;
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => {
        reject(new Error("The spam check was not completed"));
      };
      setTimeout(fail, maxWaitInMilliseconds);
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        language: document.documentElement.lang,
        callback: resolve,
        "error-callback": fail,
      });
    });
  } finally {
    if (widgetId) turnstile.remove(widgetId);
  }
}
