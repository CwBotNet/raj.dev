"use client";

import { useState, useEffect, useRef } from "react";

export function useTypingAnimation(
  words: string[],
  typingSpeed = 100,
  deletingSpeed = 60,
  pauseDuration = 1800
) {
  const [displayText, setDisplayText] = useState("");
  const wordIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function tick() {
      const wi = wordIndexRef.current;
      const currentWord = words[wi];
      const ci = charIndexRef.current;
      const deleting = isDeletingRef.current;

      if (!deleting) {
        const newCI = ci + 1;
        charIndexRef.current = newCI;
        setDisplayText(currentWord.substring(0, newCI));

        if (newCI === currentWord.length) {
          isDeletingRef.current = true;
          timeoutRef.current = setTimeout(tick, pauseDuration);
          return;
        }
        timeoutRef.current = setTimeout(tick, typingSpeed);
      } else {
        const newCI = ci - 1;
        charIndexRef.current = newCI;
        setDisplayText(currentWord.substring(0, newCI));

        if (newCI === 0) {
          isDeletingRef.current = false;
          wordIndexRef.current = (wi + 1) % words.length;
          timeoutRef.current = setTimeout(tick, 400);
          return;
        }
        timeoutRef.current = setTimeout(tick, deletingSpeed);
      }
    }

    timeoutRef.current = setTimeout(tick, typingSpeed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [words, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
}
