'use client';

import * as React from 'react';

const DEFAULT_WORDS = [
  'ART Centre Mental Health Assessment',
  'NACO ART Services Survey',
  'Mental Health Needs Assessment',
  'National Integration Platform',
];

export interface TypewriterTextProps {
  words?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseAfterTyping?: number;
  pauseAfterDeleting?: number;
  className?: string;
}

export function TypewriterText({
  words = DEFAULT_WORDS,
  typingSpeed = 50,
  deletingSpeed = 25,
  pauseAfterTyping = 2000,
  pauseAfterDeleting = 500,
  className = '',
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = React.useState('');
  const [wordIndex, setWordIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    const safeWords = words.length > 0 ? words : DEFAULT_WORDS;
    const currentWord: string = safeWords[wordIndex % safeWords.length] || safeWords[0] || '';

    if (!isDeleting) {
      if (displayText.length < currentWord.length) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseAfterTyping);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % safeWords.length);
        timer = setTimeout(() => {}, pauseAfterDeleting);
      }
    }

    return () => clearTimeout(timer);
  }, [
    displayText,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseAfterTyping,
    pauseAfterDeleting,
  ]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{displayText}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}
