import { useState } from "react";
import { Copy, Check } from "lucide-react";
import clsx from "clsx";

export default function CopyButton({ text, className }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        typeof text === "object" ? JSON.stringify(text, null, 2) : String(text)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={clsx("btn-icon", className)}
      title={copied ? "Copied!" : "Copy to clipboard"}
    >
      {copied
        ? <Check className="w-3.5 h-3.5 text-emerald-400" />
        : <Copy className="w-3.5 h-3.5" />
      }
    </button>
  );
}
