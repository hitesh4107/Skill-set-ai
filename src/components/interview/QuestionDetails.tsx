import type { InterviewQuestion } from "../../types/interview";
import GlassCard from "../dashboard/GlassCard";
import {
  ArrowRightIcon,
  BookmarkFilledIcon,
  BookmarkIcon,
  BriefcaseIcon,
  ClockIcon,
  LightbulbIcon,
  SparkleIcon,
} from "../dashboard/icons";
import { CATEGORY_STYLES, DIFFICULTY_STYLES, categoryLabel } from "./tones";

interface QuestionDetailsProps {
  question: InterviewQuestion | null;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  onNext: () => void;
  hasNext: boolean;
}

export default function QuestionDetails({
  question,
  bookmarked,
  onToggleBookmark,
  onNext,
  hasNext,
}: QuestionDetailsProps) {
  if (!question) {
    return (
      <GlassCard className="flex h-full min-h-[320px] flex-col items-center justify-center p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <SparkleIcon className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-base font-semibold text-white">Select a question</h3>
        <p className="mt-1.5 max-w-xs text-sm text-secondary">
          Pick a question from the list to see the full prompt, tags, and a sample approach.
        </p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="sticky top-24 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${CATEGORY_STYLES[question.category]}`}
        >
          {categoryLabel(question.category)}
        </span>
        <button
          onClick={onToggleBookmark}
          aria-pressed={bookmarked}
          className={`rounded-lg p-2 transition-colors ${
            bookmarked
              ? "bg-primary/15 text-primary"
              : "bg-white/5 text-secondary hover:bg-white/10 hover:text-white"
          }`}
        >
          {bookmarked ? (
            <BookmarkFilledIcon className="h-4 w-4" />
          ) : (
            <BookmarkIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{question.title}</h3>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${DIFFICULTY_STYLES[question.difficulty]}`}
        >
          {question.difficulty}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200">
          <ClockIcon className="h-3.5 w-3.5 text-primary" />
          {question.suggestedTime}
        </span>
      </div>

      {question.companies && question.companies.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <BriefcaseIcon className="h-3.5 w-3.5 text-secondary" />
          {question.companies.map((company) => (
            <span
              key={company}
              className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-zinc-200"
            >
              {company}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-zinc-200">{question.description}</p>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
        <h4 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-secondary">
          <LightbulbIcon className="h-4 w-4 text-primary" />
          Sample Approach
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{question.answer}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {question.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!hasNext}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next Question
        <ArrowRightIcon className="h-4 w-4" />
      </button>
    </GlassCard>
  );
}
