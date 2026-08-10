import type { InterviewQuestion } from "../../types/interview";
import { BookmarkFilledIcon, BookmarkIcon, ChevronDownIcon } from "../dashboard/icons";
import { CATEGORY_STYLES, DIFFICULTY_STYLES, categoryLabel } from "./tones";

interface InterviewQuestionCardProps {
  question: InterviewQuestion;
  selected: boolean;
  bookmarked: boolean;
  onSelect: () => void;
  onToggleBookmark: () => void;
}

export default function InterviewQuestionCard({
  question,
  selected,
  bookmarked,
  onSelect,
  onToggleBookmark,
}: InterviewQuestionCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`group relative cursor-pointer rounded-2xl border p-4 text-left transition-all ${
        selected
          ? "border-primary/50 bg-primary/10 shadow-[0_0_24px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_STYLES[question.category]}`}
            >
              {categoryLabel(question.category)}
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[question.difficulty]}`}
            >
              {question.difficulty}
            </span>
          </div>
          <h4 className="mt-2 text-sm font-semibold leading-snug text-white">
            {question.title}
          </h4>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
            {question.description}
          </p>
        </div>

        <button
          onClick={(event) => {
            event.stopPropagation();
            onToggleBookmark();
          }}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark question"}
          aria-pressed={bookmarked}
          className={`shrink-0 rounded-lg p-2 transition-colors ${
            bookmarked
              ? "text-primary"
              : "text-secondary hover:bg-white/10 hover:text-white"
          }`}
        >
          {bookmarked ? (
            <BookmarkFilledIcon className="h-4 w-4" />
          ) : (
            <BookmarkIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {question.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <ChevronDownIcon className="h-4 w-4 -rotate-90 text-secondary transition-colors group-hover:text-white" />
      </div>
    </div>
  );
}
