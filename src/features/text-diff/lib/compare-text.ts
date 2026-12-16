import { diffArrays } from "diff";

export type DiffLine = {
  number: number;
  text: string;
  hasNewline: boolean;
};

export type DiffRow = {
  original: DiffLine | null;
  modified: DiffLine | null;
  changed: boolean;
};

export type DiffResult = {
  rows: DiffRow[];
  additions: number;
  deletions: number;
  unchanged: number;
};

const MAX_INPUT_LENGTH = 100_000;
const MAX_LINES = 1_000;

function tokenize(text: string): string[] {
  const normalized = text.replace(/\r\n?/g, "\n");

  return normalized.match(/[^\n]*\n|[^\n]+$/g) ?? [];
}

function createLine(value: string, number: number): DiffLine {
  const hasNewline = value.endsWith("\n");

  return {
    number,
    text: hasNewline ? value.slice(0, -1) : value,
    hasNewline,
  };
}

export function compareText(original: string, modified: string): DiffResult {
  if (
    original.length > MAX_INPUT_LENGTH ||
    modified.length > MAX_INPUT_LENGTH
  ) {
    throw new Error("Each input must contain at most 100,000 code units.");
  }

  const originalLines = tokenize(original);
  const modifiedLines = tokenize(modified);

  if (originalLines.length > MAX_LINES || modifiedLines.length > MAX_LINES) {
    throw new Error(`Each input must contain at most ${MAX_LINES} lines.`);
  }

  const changes = diffArrays(originalLines, modifiedLines, {
    timeout: 100,
    maxEditLength: 2_000,
  });

  if (!changes) {
    throw new Error(
      "Comparison exceeded the processing limit. Try smaller inputs.",
    );
  }

  const rows: DiffRow[] = [];

  let originalNumber = 1;
  let modifiedNumber = 1;

  let additions = 0;
  let deletions = 0;
  let unchanged = 0;

  let removedLines: DiffLine[] = [];
  let addedLines: DiffLine[] = [];

  function flushChanges() {
    const length = Math.max(removedLines.length, addedLines.length);

    for (let index = 0; index < length; index++) {
      rows.push({
        original: removedLines[index] ?? null,
        modified: addedLines[index] ?? null,
        changed: true,
      });
    }

    removedLines = [];
    addedLines = [];
  }

  for (const change of changes) {
    if (change.removed) {
      for (const value of change.value) {
        removedLines.push(createLine(value, originalNumber++));

        deletions++;
      }
    } else if (change.added) {
      for (const value of change.value) {
        addedLines.push(createLine(value, modifiedNumber++));

        additions++;
      }
    } else {
      flushChanges();

      for (const value of change.value) {
        rows.push({
          original: createLine(value, originalNumber++),
          modified: createLine(value, modifiedNumber++),
          changed: false,
        });

        unchanged++;
      }
    }
  }

  flushChanges();

  return {
    rows,
    additions,
    deletions,
    unchanged,
  };
}
