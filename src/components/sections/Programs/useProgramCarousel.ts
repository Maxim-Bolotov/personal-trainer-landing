import { useEffect, useRef } from "react";
import { programs } from "../../../data/programs";

// Расстояние между копиями учитывает зазоры между карточками и исключает отступы трека.
const getSetWidth = (track: HTMLDivElement) => {
  const cards = track.querySelectorAll<HTMLElement>(":scope > article");
  if (cards.length <= programs.length) return track.scrollWidth / 3;
  return cards[programs.length].offsetLeft - cards[0].offsetLeft;
};

export function useProgramCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    track.scrollLeft = getSetWidth(track);

    return () => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, []);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const currentTrack = trackRef.current;
      if (!currentTrack) return;

      const oneSetWidth = getSetWidth(currentTrack);
      const left = currentTrack.scrollLeft;
      if (oneSetWidth > 0 && (left < oneSetWidth - 1 || left >= 2 * oneSetWidth - 1)) {
        currentTrack.scrollLeft = left + (left < oneSetWidth ? oneSetWidth : -oneSetWidth);
      }
    }, 120);
  };

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    // scroll-snap-stop: always останавливает прокрутку на соседней карточке.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * track.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return { trackRef, handleScroll, scroll };
}
