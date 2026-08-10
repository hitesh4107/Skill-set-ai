import { useEffect, useMemo, useState } from "react";
import { INTERVIEW_CATEGORIES, INTERVIEW_QUESTIONS } from "../../data/interviewQuestions";
import type { InterviewCategory, InterviewDifficulty, InterviewQuestion } from "../../types/interview";
import GlassCard from "../dashboard/GlassCard";
import { ClockIcon, LightbulbIcon, MicIcon, PlayIcon, RefreshIcon, TargetIcon } from "../dashboard/icons";
import { CATEGORY_STYLES, DIFFICULTY_STYLES, categoryLabel } from "./tones";

type Phase = "setup" | "session" | "done";

type CategoryFilter = "All" | InterviewCategory;
type DifficultyFilter = "All" | InterviewDifficulty;

const QUESTION_TIMER_SECONDS = 60;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

interface MockInterviewProps {
  onExit: () => void;
}

export default function MockInterview({ onExit }: MockInterviewProps) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [count, setCount] = useState(5);
  const [queue, setQueue] = useState<InterviewQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIMER_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [running, timeLeft]);

  const pool = useMemo(
    () =>
      INTERVIEW_QUESTIONS.filter(
        (question) =>
          (category === "All" || question.category === category) &&
          (difficulty === "All" || question.difficulty === difficulty)
      ),
    [category, difficulty]
  );

  const current = queue[index];

  const startSession = () => {
    const nextQueue = shuffle(pool).slice(0, count);
    setQueue(nextQueue);
    setIndex(0);
    setRevealed(false);
    setTimeLeft(QUESTION_TIMER_SECONDS);
    setRunning(true);
    setPhase("session");
  };

  const advance = () => {
    if (index + 1 >= queue.length) {
      setRunning(false);
      setPhase("done");
      return;
    }
    setIndex((prev) => prev + 1);
    setRevealed(false);
    setTimeLeft(QUESTION_TIMER_SECONDS);
    setRunning(true);
  };

  const reset = () => {
    setQueue([]);
    setIndex(0);
    setRevealed(false);
    setTimeLeft(QUESTION_TIMER_SECONDS);
    setRunning(false);
    setPhase("setup");
  };

  if (phase === "setup") {
    return (
      <GlassCard className="p-8">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <MicIcon className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">Mock Interview</h3>
            <p className="mt-1 text-sm text-secondary">
              Practice with a timed session drawn from the question bank. Configure your
              interview and press start.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Category
            </h4>
            <div className="flex flex-wrap gap-2">
              {(["All", ...INTERVIEW_CATEGORIES] as CategoryFilter[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    category === item
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-white/10 bg-white/5 text-secondary hover:text-white"
                  }`}
                >
                  {item === "All" ? "All" : categoryLabel(item as InterviewCategory)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Difficulty
            </h4>
            <div className="flex flex-wrap gap-2">
              {(["All", "Easy", "Medium", "Hard"] as DifficultyFilter[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setDifficulty(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    difficulty === item
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-white/10 bg-white/5 text-secondary hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Number of Questions
            </h4>
            <div className="flex gap-2">
              {[5, 10].map((item) => (
                <button
                  key={item}
                  onClick={() => setCount(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    count === item
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-white/10 bg-white/5 text-secondary hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {pool.length === 0 && (
          <p className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            No questions match this combination. Pick a different category or difficulty.
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={startSession}
            disabled={pool.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PlayIcon className="h-4 w-4" />
            Start Interview
          </button>
          <button
            onClick={onExit}
            className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-secondary transition-colors hover:text-white"
          >
            Back to Questions
          </button>
          <span className="ml-auto text-xs text-secondary">
            {pool.length} questions available · {QUESTION_TIMER_SECONDS}s per question
          </span>
        </div>
      </GlassCard>
    );
  }

  if (phase === "session" && current) {
    const timeLow = timeLeft <= 10;
    return (
      <GlassCard className="p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <MicIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                Question {index + 1} of {queue.length}
              </p>
              <h3 className="text-lg font-bold text-white">Mock Interview</h3>
            </div>
          </div>

          <div
            className={`rounded-2xl border px-5 py-2.5 text-center ${
              timeLow
                ? "border-red-500/40 bg-red-500/10 text-red-300"
                : "border-white/10 bg-white/5 text-white"
            }`}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
              {running ? "Time Left" : "Paused"}
            </p>
            <p className={`text-2xl font-bold tabular-nums ${timeLow ? "animate-pulse" : ""}`}>
              {formatTime(timeLeft)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400 transition-all duration-500"
              style={{ width: `${((index + 1) / queue.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_STYLES[current.category]}`}
            >
              {categoryLabel(current.category)}
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[current.difficulty]}`}
            >
              {current.difficulty}
            </span>
          </div>
          <h4 className="mt-3 text-xl font-semibold leading-snug text-white">{current.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-zinc-200">{current.description}</p>
        </div>

        {revealed && (
          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
            <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-secondary">
              <LightbulbIcon className="h-4 w-4 text-primary" />
              Sample Approach
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{current.answer}</p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            <ClockIcon className="h-4 w-4 text-primary" />
            {running ? "Pause" : "Resume"} Timer
          </button>
          {!revealed && (
            <button
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <LightbulbIcon className="h-4 w-4 text-primary" />
              Reveal Answer
            </button>
          )}
          <button
            onClick={advance}
            className="ml-auto inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {index + 1 >= queue.length ? "Finish" : "Next Question"}
          </button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-8 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
        <TargetIcon className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-xl font-bold text-white">Interview Complete</h3>
      <p className="mt-2 text-sm text-secondary">
        You worked through {queue.length} questions. Review the ones you found tough, then run
        another session.
      </p>
      <div className="mx-auto mt-6 flex max-w-md flex-wrap items-center justify-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <RefreshIcon className="h-4 w-4" />
          New Session
        </button>
        <button
          onClick={onExit}
          className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-secondary transition-colors hover:text-white"
        >
          Back to Questions
        </button>
      </div>
    </GlassCard>
  );
}
