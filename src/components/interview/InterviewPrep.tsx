import { useEffect, useMemo, useState } from "react";
import {
  CATEGORY_LABELS,
  DIFFICULTIES,
  INTERVIEW_CATEGORIES,
  INTERVIEW_QUESTIONS,
} from "../../data/interviewQuestions";
import { useBookmarks } from "../../hooks/useBookmarks";
import type { InterviewCategory, InterviewDifficulty } from "../../types/interview";
import GlassCard from "../dashboard/GlassCard";
import {
  BookmarkFilledIcon,
  BookmarkIcon,
  MicIcon,
  SearchIcon,
} from "../dashboard/icons";
import InterviewQuestionCard from "./InterviewQuestionCard";
import MockInterview from "./MockInterview";
import QuestionDetails from "./QuestionDetails";

type CategoryFilter = "All" | InterviewCategory;
type DifficultyFilter = "All" | InterviewDifficulty;

export default function InterviewPrep() {
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [query, setQuery] = useState("");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mockActive, setMockActive] = useState(false);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((question) => {
      if (category !== "All" && question.category !== category) return false;
      if (difficulty !== "All" && question.difficulty !== difficulty) return false;
      if (bookmarksOnly && !bookmarks.includes(question.id)) return false;
      if (search) {
        const haystack = `${question.title} ${question.description} ${question.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }, [category, difficulty, query, bookmarksOnly, bookmarks]);

  const selected = useMemo(
    () => filtered.find((question) => question.id === selectedId) ?? null,
    [filtered, selectedId]
  );

  useEffect(() => {
    if (selectedId && !filtered.some((question) => question.id === selectedId)) {
      setSelectedId(null);
    }
  }, [filtered, selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const handleNext = () => {
    const index = filtered.findIndex((question) => question.id === selectedId);
    if (index >= 0 && index < filtered.length - 1) {
      setSelectedId(filtered[index + 1].id);
    }
  };

  if (mockActive) {
    return <MockInterview onExit={() => setMockActive(false)} />;
  }

  const hasActiveFilter =
    category !== "All" || difficulty !== "All" || bookmarksOnly || query.trim() !== "";

  return (
    <section className="space-y-6">
      <GlassCard className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions, topics, tags..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-secondary focus:border-primary/50 focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...DIFFICULTIES] as DifficultyFilter[]).map((item) => (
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

          <button
            onClick={() => setBookmarksOnly((prev) => !prev)}
            aria-pressed={bookmarksOnly}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              bookmarksOnly
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/10 bg-white/5 text-secondary hover:text-white"
            }`}
          >
            {bookmarksOnly ? (
              <BookmarkFilledIcon className="h-3.5 w-3.5" />
            ) : (
              <BookmarkIcon className="h-3.5 w-3.5" />
            )}
            Bookmarks
            <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] tabular-nums">
              {bookmarks.length}
            </span>
          </button>

          <button
            onClick={() => setMockActive(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <MicIcon className="h-4 w-4" />
            Mock Interview
          </button>
        </div>
      </GlassCard>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Question category">
        <button
          role="tab"
          aria-selected={category === "All"}
          onClick={() => setCategory("All")}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            category === "All"
              ? "border-primary bg-primary/15 text-primary"
              : "border-white/10 bg-white/5 text-secondary hover:text-white"
          }`}
        >
          All
          <span className="ml-1.5 text-[10px] opacity-70">{INTERVIEW_QUESTIONS.length}</span>
        </button>
        {INTERVIEW_CATEGORIES.map((item) => {
          const active = category === item;
          const count = INTERVIEW_QUESTIONS.filter((q) => q.category === item).length;
          return (
            <button
              key={item}
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-white/10 bg-white/5 text-secondary hover:text-white"
              }`}
            >
              {CATEGORY_LABELS[item]}
              <span className="ml-1.5 text-[10px] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-secondary">
              {filtered.length} {filtered.length === 1 ? "question" : "questions"}
              {hasActiveFilter && " matched"}
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map((question) => (
                <InterviewQuestionCard
                  key={question.id}
                  question={question}
                  selected={question.id === selectedId}
                  bookmarked={isBookmarked(question.id)}
                  onSelect={() => handleSelect(question.id)}
                  onToggleBookmark={() => toggleBookmark(question.id)}
                />
              ))}
            </div>
          ) : (
            <GlassCard className="p-10 text-center text-sm text-secondary">
              {bookmarksOnly
                ? "No bookmarked questions match these filters yet."
                : "No questions match your filters. Try a different category or search term."}
            </GlassCard>
          )}
        </div>

        <div>
          <QuestionDetails
            question={selected}
            bookmarked={selected ? isBookmarked(selected.id) : false}
            onToggleBookmark={() => {
              if (selected) toggleBookmark(selected.id);
            }}
            onNext={handleNext}
            hasNext={selected
              ? filtered.findIndex((q) => q.id === selected.id) < filtered.length - 1
              : false}
          />
        </div>
      </div>
    </section>
  );
}
