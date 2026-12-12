"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

/**
 * The assistant bundle is ~70 KiB of JavaScript. It is not needed to read the
 * page, so it is only fetched when a visitor actually asks for the chat.
 * Hovering the button starts the download slightly earlier.
 */
const ChatWidget = dynamic(
  () => import("@/components/site/ChatWidget").then((mod) => mod.ChatWidget),
  { ssr: false },
);

function loadChunk() {
  void import("@/components/site/ChatWidget");
}

export function ChatWidgetLoader() {
  const [armed, setArmed] = useState(false);

  if (armed) return <ChatWidget defaultOpen />;

  return (
    <button
      type="button"
      onClick={() => setArmed(true)}
      onMouseEnter={loadChunk}
      onFocus={loadChunk}
      aria-label="Chat with Digimark"
      aria-expanded={false}
      className="fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-white shadow-[0_18px_40px_-18px_rgba(17, 17, 17,0.7)] transition-colors hover:bg-blue-600"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.4 9.4 0 0 1-3.3-.6L4 21l1.7-4.3A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
