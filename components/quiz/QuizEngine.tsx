"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Award,
  AlertCircle,
} from "lucide-react";
import { withBasePath } from "@/lib/assetPath";
import type { QuestionItem } from "@/data/testSeries";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface QuizEngineProps {
  topicSlug: string;
  topicTitle: string;
  questions: QuestionItem[];
  defaultMinutes?: number;
}

interface SavedProgress {
  answers: Record<number, number>;
  flagged: number[];
  bestScore?: number;
  lastSubmittedAt?: string;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function QuizEngine({
  topicSlug,
  topicTitle,
  questions,
  defaultMinutes = 10,
}: QuizEngineProps) {
  const storageKey = `mj_quiz_${topicSlug}`;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load saved progress from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed: SavedProgress = JSON.parse(raw);
        if (parsed.answers) setAnswers(parsed.answers);
        if (Array.isArray(parsed.flagged)) setFlagged(parsed.flagged);
        if (typeof parsed.bestScore === "number") setBestScore(parsed.bestScore);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  // Persist progress to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedProgress = {
        answers,
        flagged,
        bestScore: bestScore ?? undefined,
      };
      localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [answers, flagged, bestScore, hydrated, storageKey]);

  const handleSubmit = useCallback(() => {
    const correctCount = questions.reduce((acc, q, idx) => {
      return acc + (answers[idx] === q.answerIndex ? 1 : 0);
    }, 0);
    const pct =
      questions.length > 0
        ? Math.round((correctCount / questions.length) * 100)
        : 0;
    setBestScore((prev) => (prev === null ? pct : Math.max(prev, pct)));
    setSubmitted(true);
  }, [answers, questions]);

  // Countdown timer
  useEffect(() => {
    if (submitted || questions.length === 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted, questions.length, handleSubmit]);

  const handleSelectOption = (optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIdx }));
  };

  const toggleFlag = () => {
    if (submitted) return;
    setFlagged((prev) =>
      prev.includes(currentIndex)
        ? prev.filter((i) => i !== currentIndex)
        : [...prev, currentIndex]
    );
  };

  const handleRetry = () => {
    setAnswers({});
    setFlagged([]);
    setCurrentIndex(0);
    setSecondsLeft(defaultMinutes * 60);
    setSubmitted(false);
  };

  if (questions.length === 0) {
    return (
      <Card className="p-8 text-center">
        <AlertCircle className="h-10 w-10 text-gold mx-auto mb-3" aria-hidden="true" />
        <h2 className="font-heading text-2xl font-bold text-green-900">
          Questions Coming Soon
        </h2>
        <p className="mt-2 text-sm text-gray-600 max-w-md mx-auto">
          We are currently finalizing verified MCQs for {topicTitle}. Please check
          back soon or explore other topics in the test series.
        </p>
      </Card>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.answerIndex ? 1 : 0),
    0
  );
  const scorePercent = Math.round((correctCount / questions.length) * 100);

  if (submitted) {
    return (
      <div className="space-y-6">
        {/* Score Summary */}
        <Card className="p-6 md:p-8 border-t-4 border-t-gold">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-6 w-6 text-gold" aria-hidden="true" />
                <Badge variant={scorePercent >= 60 ? "green" : "warning"}>
                  {scorePercent >= 60 ? "Good Performance" : "Needs More Practice"}
                </Badge>
              </div>
              <h2 className="font-heading text-3xl font-bold text-green-900">
                Your Score: {correctCount} / {questions.length} ({scorePercent}%)
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Best Score on this device:{" "}
                <strong className="text-green-900">{bestScore ?? scorePercent}%</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={handleRetry} variant="primary">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retry Test</span>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
            <div className="rounded-xl bg-green-50 p-3 border border-green-700/15">
              <p className="font-bold text-xl text-green-900">{correctCount}</p>
              <p className="text-gray-600">Correct</p>
            </div>
            <div className="rounded-xl bg-red-50 p-3 border border-red-200">
              <p className="font-bold text-xl text-red-700">
                {answeredCount - correctCount}
              </p>
              <p className="text-gray-600">Wrong</p>
            </div>
            <div className="rounded-xl bg-gray-100 p-3 border border-gray-200">
              <p className="font-bold text-xl text-gray-800">
                {questions.length - answeredCount}
              </p>
              <p className="text-gray-600">Skipped</p>
            </div>
          </div>
        </Card>

        {/* Detailed Review */}
        <div className="space-y-4">
          <h3 className="font-heading text-xl font-bold text-green-900">
            Answer Review & Explanations
          </h3>
          {questions.map((q, idx) => {
            const userAns = answers[idx];
            const isCorrect = userAns === q.answerIndex;
            return (
              <Card key={q.id} className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="font-semibold text-gray-900">
                    <span className="text-green-700 mr-1.5">Q{idx + 1}.</span>
                    {q.question}
                  </p>
                  {isCorrect ? (
                    <CheckCircle2
                      className="h-5 w-5 text-green-700 shrink-0"
                      aria-label="Correct"
                    />
                  ) : (
                    <XCircle
                      className="h-5 w-5 text-red-600 shrink-0"
                      aria-label="Incorrect"
                    />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {q.options.map((opt, optIdx) => {
                    const isRightOption = optIdx === q.answerIndex;
                    const isUserPick = optIdx === userAns;
                    let cls = "border-gray-200 bg-gray-50 text-gray-700";
                    if (isRightOption) {
                      cls = "border-green-700 bg-green-50 text-green-900 font-semibold";
                    } else if (isUserPick && !isRightOption) {
                      cls = "border-red-400 bg-red-50 text-red-800";
                    }
                    return (
                      <div
                        key={`${q.id}-${optIdx}`}
                        className={`rounded-lg border px-3 py-2 ${cls}`}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </div>
                    );
                  })}
                </div>

                {q.explanation && (
                  <p className="mt-3 text-xs sm:text-sm text-gray-600 bg-surface-soft rounded-lg p-3 border border-green-900/10">
                    <strong className="text-green-900">Explanation:</strong>{" "}
                    {q.explanation}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const isFlagged = flagged.includes(currentIndex);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Main Question Panel */}
      <div className="lg:col-span-8">
        <Card className="p-5 sm:p-7">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Badge variant="green">
                Question {currentIndex + 1} of {questions.length}
              </Badge>
              {bestScore !== null && (
                <Badge variant="gold">Best: {bestScore}%</Badge>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  secondsLeft < 60
                    ? "bg-red-100 text-red-700"
                    : "bg-green-50 text-green-900"
                }`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{formatTime(secondsLeft)}</span>
              </span>
              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                  isFlagged
                    ? "bg-gold/20 border-gold text-green-900"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isFlagged ? "Marked" : "Mark for Review"}</span>
              </button>
            </div>
          </div>

          {/* Question Text */}
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 leading-snug mb-5">
            {currentQuestion.question}
          </h2>

          {currentQuestion.image && (
            <div className="relative h-48 w-full mb-5 rounded-xl overflow-hidden border border-gray-200 bg-white">
              <Image
                src={withBasePath(currentQuestion.image)}
                alt={`Diagram for question ${currentIndex + 1}`}
                fill
                className="object-contain p-2"
              />
            </div>
          )}

          {/* Options */}
          <div className="space-y-3" role="radiogroup" aria-label="Answer options">
            {currentQuestion.options.map((option, optIdx) => {
              const selected = answers[currentIndex] === optIdx;
              return (
                <button
                  key={`${currentQuestion.id}-opt-${optIdx}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-sm sm:text-base transition-all ${
                    selected
                      ? "border-green-900 bg-green-50 text-green-900 font-semibold shadow-xs"
                      : "border-gray-200 bg-white text-gray-800 hover:border-green-700/40 hover:bg-surface-soft"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      selected
                        ? "bg-green-900 text-gold-light"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Navigation */}
          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </Button>

            <div className="flex items-center gap-2">
              {currentIndex < questions.length - 1 ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                  }
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button type="button" variant="primary" size="sm" onClick={handleSubmit}>
                  Submit Test
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Question Navigation Palette */}
      <div className="lg:col-span-4 space-y-4">
        <Card className="p-5">
          <h3 className="font-heading text-lg font-bold text-green-900 mb-3">
            Question Palette
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isAnswered = answers[idx] !== undefined;
              const isMarked = flagged.includes(idx);
              const isCurrent = idx === currentIndex;

              let bg = "bg-gray-100 text-gray-700 border-gray-200";
              if (isMarked) {
                bg = "bg-gold/25 text-green-900 border-gold";
              } else if (isAnswered) {
                bg = "bg-green-900 text-white border-green-900";
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to question ${idx + 1}`}
                  className={`h-10 rounded-lg border text-xs font-bold transition-transform ${bg} ${
                    isCurrent ? "ring-2 ring-gold ring-offset-2 scale-105" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-[11px] text-gray-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-green-900 inline-block" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gold/60 inline-block" />
              <span>Review</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gray-200 inline-block" />
              <span>Pending</span>
            </div>
          </div>

          <div className="mt-5">
            <Button
              type="button"
              variant="primary"
              className="w-full"
              onClick={handleSubmit}
            >
              Submit Test ({answeredCount}/{questions.length})
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

