"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { phrases } from "@/lib/words";

export type TestResult = {
  wpm: number;
  accuracy: number;
  date: number;
};

const TEST_DURATION = 60; // in seconds

export function useTypingTest() {
  const [phrase, setPhrase] = useState("");
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const [stats, setStats] = useState({ wpm: 0, accuracy: 100 });
  const [errors, setErrors] = useState(0);
  const [lastKeyPressed, setLastKeyPressed] = useState<string | null>(null);
  const [results, setResults] = useState<TestResult[]>([]);

  const timerInterval = useRef<NodeJS.Timeout | null>(null);
  const totalTyped = useRef(0);

  const loadResults = useCallback(() => {
    try {
      const storedResults = localStorage.getItem("typingTestResults");
      if (storedResults) {
        setResults(JSON.parse(storedResults));
      }
    } catch (error) {
      console.error("Could not load results from localStorage", error);
    }
  }, []);

  useEffect(() => {
    loadResults();
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  }, [loadResults]);

  const saveResult = useCallback(
    (newResult: TestResult) => {
      const newResults = [...results, newResult].sort((a, b) => b.date - a.date);
      setResults(newResults);
      try {
        localStorage.setItem("typingTestResults", JSON.stringify(newResults));
      } catch (error) {
        console.error("Could not save result to localStorage", error);
      }
    },
    [results]
  );

  const clearResults = useCallback(() => {
    setResults([]);
    try {
      localStorage.removeItem("typingTestResults");
    } catch (error) {
      console.error("Could not clear results from localStorage", error);
    }
  }, []);
  
  const startTimer = useCallback(() => {
    if (timerInterval.current) clearInterval(timerInterval.current);
    timerInterval.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerInterval.current!);
          setStatus("finished");
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  }, []);

  const startGame = useCallback(() => {
    if (status === 'idle') {
      setStatus('running');
      startTimer();
    }
  }, [status, startTimer]);

  const resetTest = useCallback(() => {
    setStatus("idle");
    setTyped("");
    setErrors(0);
    totalTyped.current = 0;
    setLastKeyPressed(null);
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
    setTimeLeft(TEST_DURATION);
    setStats({ wpm: 0, accuracy: 100 });
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
      timerInterval.current = null;
    }
  }, []);
  
  useEffect(() => {
    if (status === 'finished') {
       if (timerInterval.current) clearInterval(timerInterval.current);
       if(totalTyped.current > 0) {
         saveResult({wpm: stats.wpm, accuracy: stats.accuracy, date: Date.now()});
       }
    }
  }, [status, stats.wpm, stats.accuracy, saveResult])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (status !== 'running' || (e.key.length > 1 && e.key !== 'Backspace' && e.key !== ' ')) return;
      e.preventDefault();

      setLastKeyPressed(e.key);

      let newTyped = typed;
      if (e.key === "Backspace") {
        if (typed.length > 0) {
          newTyped = typed.slice(0, -1);
        }
      } else {
        totalTyped.current++;
        if (typed.length < phrase.length) {
          if (e.key !== phrase[typed.length]) {
            setErrors((prev) => prev + 1);
          }
          newTyped += e.key;
        }
      }
      
      if (newTyped.length >= phrase.length) {
        setStatus("finished");
        if (timerInterval.current) clearInterval(timerInterval.current);
      }
      
      setTyped(newTyped);

    },
    [typed, phrase, status]
  );
  
  useEffect(() => {
    const elapsedSeconds = TEST_DURATION - timeLeft;
    const correctChars = typed.split('').filter((char, index) => char === phrase[index]).length;
    const wpm = elapsedSeconds > 0 ? (correctChars / 5) / (elapsedSeconds / 60) : 0;
    const accuracy = totalTyped.current > 0 ? ((totalTyped.current - errors) / totalTyped.current) * 100 : 100;

    setStats({ wpm: Math.round(wpm), accuracy: Math.round(accuracy) });

  }, [typed, timeLeft, errors, phrase]);

  useEffect(() => {
    if (status === "running") {
      window.addEventListener("keydown", handleKeyDown);
    } else {
      window.removeEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [status, handleKeyDown]);

  return {
    status,
    phrase,
    typed,
    timeLeft,
    stats,
    lastKeyPressed,
    results,
    resetTest,
    clearResults,
    startGame,
  };
}
