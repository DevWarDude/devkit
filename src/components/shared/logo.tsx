import Link from "next/link";
import { Terminal } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Terminal className="size-5" strokeWidth={2.5} />
      </div>

      <div>
        <span className="block text-base font-semibold tracking-tight">
          DevKit
        </span>

        <span className="block text-xs text-muted-foreground">
          Developer workspace
        </span>
      </div>
    </Link>
  );
}
