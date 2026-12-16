export type RegexRequest = {
  pattern: string;
  flags: string;
  text: string;
};

export type RegexMatch = {
  value: string;
  start: number;
  end: number;
  captures: (string | null)[];
  namedGroups: {
    name: string;
    value: string | null;
  }[];
};

export type RegexResult = {
  matches: RegexMatch[];
  limited: boolean;
};

type WorkerResponse =
  | {
      ok: true;
      result: RegexResult;
    }
  | {
      ok: false;
      error: string;
    };

const TIMEOUT_MS = 2_000;

export function runRegex(
  request: RegexRequest,
  signal: AbortSignal,
): Promise<RegexResult> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Cancelled", "AbortError"));
      return;
    }

    if (request.pattern.length > 2_000) {
      reject(new Error("Pattern exceeds the maximum length."));
      return;
    }

    if (request.text.length > 50_000) {
      reject(new Error("Test text exceeds the maximum length."));
      return;
    }

    const worker = new Worker("/workers/regex.worker.js");

    let settled = false;

    function cleanup(): boolean {
      if (settled) return false;

      settled = true;

      clearTimeout(timer);

      signal.removeEventListener("abort", abort);

      worker.terminate();

      return true;
    }

    function fail(error: Error) {
      if (cleanup()) {
        reject(error);
      }
    }

    function abort() {
      fail(new DOMException("Cancelled", "AbortError"));
    }

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      if (!cleanup()) return;

      if (event.data.ok) {
        resolve(event.data.result);
      } else {
        reject(new Error(event.data.error));
      }
    };

    worker.onerror = (event) => {
      event.preventDefault();

      fail(new Error("Regex worker failed to execute."));
    };

    worker.onmessageerror = () => {
      fail(new Error("Unable to read regex worker results."));
    };

    const timer = setTimeout(() => {
      fail(
        new Error(
          "Evaluation timed out. Try a simpler pattern or shorter text.",
        ),
      );
    }, TIMEOUT_MS);

    signal.addEventListener("abort", abort, { once: true });

    try {
      worker.postMessage(request);
    } catch (error) {
      if (cleanup()) {
        reject(error);
      }
    }
  });
}
