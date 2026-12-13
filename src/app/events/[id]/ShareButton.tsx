
"use client";

import { Share2 } from "lucide-react";

export default function ShareButton() {
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Event link copied!");
      }
    } catch (error) {
      console.log("Sharing cancelled or failed:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
    >
      <Share2 size={17} />
      Share Event
    </button>
  );
}
