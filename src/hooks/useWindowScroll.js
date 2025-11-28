import { useState, useCallback } from "react";
import { useWindowEvent } from "./useWindowEvent";

function getScrollPosition() {
  if (typeof window === "undefined") {
    return { x: 0, y: 0 };
  }

  return {
    x: window.scrollX || window.pageXOffset || 0,
    y: window.scrollY || window.pageYOffset || 0,
  };
}

export function useWindowScroll() {
  const [scroll, setScroll] = useState(() => getScrollPosition());

  const handleScroll = useCallback(() => {
    setScroll(getScrollPosition());
  }, []);

  useWindowEvent("scroll", handleScroll, { passive: true });

  const scrollTo = useCallback((coords = {}) => {
    if (typeof window === "undefined") return;

    const current = getScrollPosition();

    const targetX = typeof coords.x === "number" ? coords.x : current.x;
    const targetY = typeof coords.y === "number" ? coords.y : current.y;

    window.scrollTo({
      left: targetX,
      top: targetY,
      behavior: "smooth",
    });
  }, []);

  return [scroll, scrollTo];
}
