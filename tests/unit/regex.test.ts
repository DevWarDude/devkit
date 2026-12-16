import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  runRegex,
  type RegexRequest,
  type RegexResult,
} from "@/features/regex/lib/run-regex";

const workerSource = readFileSync(
  new URL("../../public/workers/regex.worker.js", import.meta.url),
  "utf8",
);

function evaluate(request: RegexRequest) {
  const addEventListener = vi.fn();
  const postMessage = vi.fn();

  runInNewContext(workerSource, {
    addEventListener,
    postMessage,
  });

  const handler = addEventListener.mock.calls[0][1] as (event: {
    data: RegexRequest;
  }) => void;

  handler({ data: request });

  return postMessage.mock.calls[0][0];
}

describe("Regex Worker", () => {
  it("finds multiple matches", () => {
    const response = evaluate({
      pattern: "\\d+",
      flags: "g",
      text: "Order 123, item 45",
    });

    expect(response).toMatchObject({
      ok: true,
      result: {
        matches: [{ value: "123" }, { value: "45" }],
        limited: false,
      },
    });
  });

  it("finds one match without the global flag", () => {
    const response = evaluate({
      pattern: "\\d+",
      flags: "",
      text: "123 456",
    });

    expect(response.result.matches).toHaveLength(1);
  });

  it("supports named capture groups", () => {
    const response = evaluate({
      pattern: "(?<id>\\d+)",
      flags: "g",
      text: "User 123",
    });

    expect(response.result.matches[0].namedGroups).toEqual([
      {
        name: "id",
        value: "123",
      },
    ]);
  });

  it("handles empty Unicode matches", () => {
    const response = evaluate({
      pattern: "(?:)",
      flags: "gu",
      text: "😀",
    });

    expect(response.result.matches).toMatchObject([
      { start: 0, end: 0 },
      { start: 2, end: 2 },
    ]);
  });

  it("rejects invalid patterns", () => {
    const response = evaluate({
      pattern: "(",
      flags: "g",
      text: "Hello",
    });

    expect(response.ok).toBe(false);
  });

  it("limits the number of matches", () => {
    const response = evaluate({
      pattern: "a",
      flags: "g",
      text: "a".repeat(500),
    });

    expect(response.result.matches).toHaveLength(200);
    expect(response.result.limited).toBe(true);
  });

  it("rejects oversized patterns", () => {
    const response = evaluate({
      pattern: "a".repeat(2001),
      flags: "g",
      text: "Hello",
    });

    expect(response.ok).toBe(false);
  });
});

function createMockWorker() {
  const worker = {
    postMessage: vi.fn(),
    terminate: vi.fn(),

    onmessage: null as
      | ((event: {
          data: {
            ok: true;
            result: RegexResult;
          };
        }) => void)
      | null,
  };

  vi.stubGlobal("Worker", function () {
    return worker;
  });

  return worker;
}

describe("Regex Runner", () => {
  const request = {
    pattern: "hello",
    flags: "g",
    text: "hello world",
  };

  afterEach(() => {
    vi.useRealTimers();
  });

  it("terminates the worker after successful execution", async () => {
    vi.useFakeTimers();

    const worker = createMockWorker();

    const controller = new AbortController();

    const pending = runRegex(request, controller.signal);

    const result: RegexResult = {
      matches: [],
      limited: false,
    };

    worker.onmessage?.({
      data: {
        ok: true,
        result,
      },
    });

    await expect(pending).resolves.toEqual(result);

    expect(worker.terminate).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("terminates the worker when execution times out", async () => {
    vi.useFakeTimers();

    const worker = createMockWorker();

    const controller = new AbortController();

    const pending = runRegex(request, controller.signal);

    const assertion = expect(pending).rejects.toThrow(/timed out/i);

    await vi.advanceTimersByTimeAsync(2000);

    await assertion;

    expect(worker.terminate).toHaveBeenCalledOnce();
  });

  it("supports cancellation", async () => {
    vi.useFakeTimers();

    const worker = createMockWorker();

    const controller = new AbortController();

    const pending = runRegex(request, controller.signal);

    const assertion = expect(pending).rejects.toMatchObject({
      name: "AbortError",
    });

    controller.abort();

    await assertion;

    expect(worker.terminate).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });
});
