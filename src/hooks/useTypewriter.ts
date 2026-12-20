"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type TypewriterOptions = {
  typingMs?: number;
  deletingMs?: number;
  pauseMs?: number;
};

export function useTypewriter(
  words: string[],
  { typingMs = 55, deletingMs = 32, pauseMs = 1600 }: TypewriterOptions = {},
) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setStarted(true), 1600);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!started || words.length === 0 || prefersReducedMotion) {
      return;
    }

    const currentWord = words[wordIndex] ?? "";
    const isWordComplete = !isDeleting && text === currentWord;
    const isWordCleared = isDeleting && text === "";

    const timeout = window.setTimeout(
      () => {
        if (isWordComplete) {
          setIsDeleting(true);
          return;
        }

        if (isWordCleared) {
          setIsDeleting(false);
          setWordIndex((current) => (current + 1) % words.length);
          return;
        }

        const nextLength = isDeleting ? text.length - 1 : text.length + 1;
        setText(currentWord.slice(0, nextLength));
      },
      isWordComplete ? pauseMs : isDeleting ? deletingMs : typingMs,
    );

    return () => window.clearTimeout(timeout);
  }, [
    deletingMs,
    isDeleting,
    pauseMs,
    prefersReducedMotion,
    text,
    typingMs,
    started,
    wordIndex,
    words,
  ]);

  if (words.length === 0) {
    return "";
  }

  if (prefersReducedMotion) {
    return words[0] ?? "";
  }

  return text;
}
