const MAX_PATTERN_LENGTH = 2_000;
const MAX_TEXT_LENGTH = 50_000;
const MAX_MATCHES = 200;
const MAX_CAPTURE_GROUPS = 50;
const MAX_RESULT_LENGTH = 250_000;

globalThis.addEventListener("message", (event) => {
  try {
    const { pattern, flags, text } = event.data;

    if (
      typeof pattern !== "string" ||
      typeof flags !== "string" ||
      typeof text !== "string"
    ) {
      throw new Error("Invalid regex input.");
    }

    if (pattern.length > MAX_PATTERN_LENGTH) {
      throw new Error("Pattern exceeds the maximum length.");
    }

    if (text.length > MAX_TEXT_LENGTH) {
      throw new Error("Test text exceeds the maximum length.");
    }

    if (!/^[gimsuy]*$/.test(flags)) {
      throw new Error("Unsupported regex flags.");
    }

    const regex = new RegExp(pattern, flags);

    const candidates = regex.global ? text.matchAll(regex) : [regex.exec(text)];

    const matches = [];

    let limited = false;
    let totalLength = 0;

    for (const match of candidates) {
      if (!match) continue;

      if (match.length - 1 > MAX_CAPTURE_GROUPS) {
        throw new Error("Too many capture groups.");
      }

      const value = match[0];

      const captures = match.slice(1).map((capture) => capture ?? null);

      const namedGroups = Object.entries(match.groups ?? {}).map(
        ([name, value]) => ({
          name,
          value: value ?? null,
        }),
      );

      const matchLength =
        value.length +
        captures.reduce((sum, capture) => sum + (capture?.length ?? 0), 0) +
        namedGroups.reduce(
          (sum, group) => sum + group.name.length + (group.value?.length ?? 0),
          0,
        );

      if (totalLength + matchLength > MAX_RESULT_LENGTH) {
        limited = true;
        break;
      }

      totalLength += matchLength;

      matches.push({
        value,
        start: match.index,
        end: match.index + value.length,
        captures,
        namedGroups,
      });

      if (matches.length >= MAX_MATCHES) {
        limited = true;
        break;
      }
    }

    globalThis.postMessage({
      ok: true,
      result: {
        matches,
        limited,
      },
    });
  } catch (error) {
    globalThis.postMessage({
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to evaluate regular expression.",
    });
  }
});
