type CodeViewerProps = {
  value: string;
  label: string;
  height?: string;
  placeholder?: string;
};

const MAX_NUMBERED_LINES = 10_000;

export function CodeViewer({
  value,
  label,
  height = "420px",
  placeholder = "Your generated output will appear here...",
}: CodeViewerProps) {
  const lineCount = value ? value.split("\n").length : 0;

  const lineNumbers =
    lineCount <= MAX_NUMBERED_LINES
      ? Array.from({ length: lineCount }, (_, index) => index + 1).join("\n")
      : null;

  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      style={{ height }}
      className="overflow-auto bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    >
      {!value ? (
        <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
          {placeholder}
        </div>
      ) : (
        <div className="flex w-max min-w-full font-mono text-sm leading-6">
          {lineNumbers && (
            <pre
              aria-hidden="true"
              className="sticky left-0 shrink-0 select-none border-r border-border bg-card px-4 py-4 text-right text-muted-foreground"
            >
              {lineNumbers}
            </pre>
          )}

          <pre className="min-w-max flex-1 whitespace-pre px-4 py-4 text-foreground">
            <code>{value}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
