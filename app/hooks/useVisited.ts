'use client';

import { useState, useEffect } from 'react';

const VISITED_KEY = 'wild-swim-visited';
const WANT_KEY = 'wild-swim-want';

export function useVisited() {
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [wantToVisit, setWantToVisit] = useState<Set<string>>(new Set());

  useEffect(() => {
    const savedVisited = localStorage.getItem(VISITED_KEY);
    const savedWant = localStorage.getItem(WANT_KEY);
    if (savedVisited) setVisited(new Set(JSON.parse(savedVisited)));
    if (savedWant) setWantToVisit(new Set(JSON.parse(savedWant)));
  }, []);

  const toggleVisited = (id: string) => {
    setVisited(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        // Remove from want-to-visit if marking as visited
        setWantToVisit(w => {
          const wNext = new Set(w);
          wNext.delete(id);
          localStorage.setItem(WANT_KEY, JSON.stringify([...wNext]));
          return wNext;
        });
      }
      localStorage.setItem(VISITED_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  const toggleWantToVisit = (id: string) => {
    setWantToVisit(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        // Remove from visited if marking as want-to-visit
        setVisited(v => {
          const vNext = new Set(v);
          vNext.delete(id);
          localStorage.setItem(VISITED_KEY, JSON.stringify([...vNext]));
          return vNext;
        });
      }
      localStorage.setItem(WANT_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  return { visited, wantToVisit, toggleVisited, toggleWantToVisit };
}
