"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDebouncedButtons } from "@/hooks/useDebouncedButtons";
import { sendBoardColor, type BoardColor } from "@/lib/boardOutput";
import {
  appendRandomColor,
  randomColor,
  type GamePhase,
} from "@/features/game/lib/gameEngine";

const BEST_SCORE_KEY = "color-memory-best-score";

export function useColorMemoryGame() {
  const { joystickButtonPressed } = useDebouncedButtons();

  const [phase, setPhase] = useState<GamePhase>("ready");
  const [sequence, setSequence] = useState<BoardColor[]>([randomColor()]);
  const [answerIndex, setAnswerIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hintsRemaining, setHintsRemaining] = useState(3);
  const [hintColor, setHintColor] = useState<BoardColor | null>(null);
  const [bestScore, setBestScore] = useState(0);
  const [isHintHolding, setIsHintHolding] = useState(false);

  const timers = useRef<number[]>([]);
  const playbackRun = useRef(0);
  const hintConsumedInHold = useRef(false);
  const hintTimer = useRef<number | null>(null);
  const wasJoystickButtonPressed = useRef(false);
  const answerFeedbackId = useRef(0);
  const [answerFeedback, setAnswerFeedback] = useState<{
    color: BoardColor;
    result: "correct" | "incorrect";
    id: number;
  } | null>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const clearAnswerFeedback = useCallback(() => {
    setAnswerFeedback(null);
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem(BEST_SCORE_KEY);
    if (stored !== null) {
      const parsed = Number(stored);
      if (Number.isInteger(parsed) && parsed >= 0) setBestScore(parsed);
    }
  }, []);

  const saveBestScore = useCallback((nextScore: number) => {
    setBestScore((current) => {
      const nextBest = Math.max(current, nextScore);
      window.localStorage.setItem(BEST_SCORE_KEY, String(nextBest));
      return nextBest;
    });
  }, []);

  const playSequence = useCallback((colors: BoardColor[]) => {
    clearTimers();
    playbackRun.current += 1;
    const run = playbackRun.current;
    setPhase("showing-sequence");
    setAnswerIndex(0);

    colors.forEach((color, index) => {
      const startTimer = window.setTimeout(() => {
        if (playbackRun.current !== run) return;
        sendBoardColor(color);
      }, 800 + index * 1400);
      timers.current.push(startTimer);

      const offTimer = window.setTimeout(() => {
        if (playbackRun.current !== run) return;
        sendBoardColor(0);
      }, 1500 + index * 1400);
      timers.current.push(offTimer);
    });

    const finishTimer = window.setTimeout(() => {
      if (playbackRun.current !== run) return;
      setPhase("answering");
    }, 800 + colors.length * 1400);
    timers.current.push(finishTimer);
  }, [clearTimers]);

  const restart = useCallback(() => {
    clearTimers();
    playbackRun.current += 1;
    const first = [randomColor()] as BoardColor[];
    setSequence(first);
    setAnswerIndex(0);
    setScore(0);
    setHintsRemaining(3);
    setHintColor(null);
    setAnswerFeedback(null);
    setIsHintHolding(false);
    hintConsumedInHold.current = false;
    playSequence(first);
  }, [clearTimers, playSequence]);

  useEffect(() => {
    const timer = window.setTimeout(() => playSequence(sequence), 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => () => {
    clearTimers();
    if (hintTimer.current !== null) window.clearTimeout(hintTimer.current);
  }, [clearTimers]);

  const pause = useCallback(() => {
    if (phase === "showing-sequence" || phase === "answering") {
      clearTimers();
      playbackRun.current += 1;
      setPhase("paused");
    }
  }, [clearTimers, phase]);

  const resume = useCallback(() => {
    if (phase !== "paused") return;
    setPhase("answering");
  }, [phase]);

  const giveUp = useCallback(() => {
    clearTimers();
    saveBestScore(score);
    setPhase("gameover");
  }, [clearTimers, saveBestScore, score]);

  const submitAnswer = useCallback((color: BoardColor) => {
    if (phase !== "answering") return;

    const correct = color === sequence[answerIndex];
    answerFeedbackId.current += 1;
    setAnswerFeedback({
      color,
      result: correct ? "correct" : "incorrect",
      id: answerFeedbackId.current,
    });

    if (!correct) {
      saveBestScore(score);
      setPhase("gameover");
      return;
    }

    const nextAnswerIndex = answerIndex + 1;
    setHintColor(null);

    if (nextAnswerIndex < sequence.length) {
      setAnswerIndex(nextAnswerIndex);
      return;
    }

    const nextScore = score + 1;
    const nextSequence = appendRandomColor(sequence);
    setScore(nextScore);
    saveBestScore(nextScore);
    setSequence(nextSequence);
    setAnswerIndex(0);
    playSequence(nextSequence);
  }, [answerIndex, phase, playSequence, saveBestScore, score, sequence]);

  useEffect(() => {
    const isPressed = joystickButtonPressed;
    if (phase !== "answering") {
      wasJoystickButtonPressed.current = isPressed;
      hintConsumedInHold.current = false;
      setIsHintHolding(false);
      return;
    }

    if (isPressed && !wasJoystickButtonPressed.current) {
      hintConsumedInHold.current = false;
      setIsHintHolding(true);
      hintTimer.current = window.setTimeout(() => {
        if (!hintConsumedInHold.current && hintsRemaining > 0) {
          hintConsumedInHold.current = true;
          setHintsRemaining((current) => current - 1);
          setHintColor(sequence[answerIndex] ?? null);
        }
      }, 700);
    }

    if (!isPressed) {
      wasJoystickButtonPressed.current = false;
      hintConsumedInHold.current = false;
      setIsHintHolding(false);
      if (hintTimer.current !== null) {
        window.clearTimeout(hintTimer.current);
        hintTimer.current = null;
      }
    } else {
      wasJoystickButtonPressed.current = true;
    }
  }, [answerIndex, joystickButtonPressed, hintsRemaining, phase, sequence]);

  return {
    phase,
    sequence,
    answerIndex,
    score,
    bestScore,
    hintsRemaining,
    hintColor,
    isHintHolding,
    answerFeedback,
    clearAnswerFeedback,
    restart,
    pause,
    resume,
    giveUp,
    submitAnswer,
  };
}
