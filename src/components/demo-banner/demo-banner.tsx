import { useState } from "react";
import { X } from "lucide-react";
import { DEMO_BANNER_DISMISSED_KEY } from "@/constants/store";

const isDismissed = () =>
  localStorage.getItem(DEMO_BANNER_DISMISSED_KEY) === "true";

export const DemoBanner = () => {
  const [isVisible, setIsVisible] = useState(() => !isDismissed());

  if (!isVisible) {
    return null;
  }

  const dismiss = () => {
    localStorage.setItem(DEMO_BANNER_DISMISSED_KEY, "true");
    setIsVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Demo notice"
      className="bg-brand-700 text-white"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2 text-sm">
        <p className="flex-1 text-center">
          Orderly is a demo store. Payments run in Stripe test mode, and the
          photos come from Unsplash via Wikimedia Commons.
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close the demo notice"
          className="rounded-md p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
