import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Plus, Search, X, Copy, Check, Lightbulb } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

const STORAGE_KEY = 'aashish_thinking_notes_v1';

export default function ThinkingSection() {
  const [customNotes, setCustomNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNote, setActiveNote] = useState(null);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  // Composer form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('AI & ML');
  const [summary, setSummary] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [body, setBody] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customNotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [customNotes]);

  const allNotes = useMemo(
    () => [...customNotes, ...portfolioData.thinkingAndLearnings],
    [customNotes]
  );

  const categories = useMemo(() => {
    const unique = new Set(allNotes.map((n) => n.category));
    return ['All', ...Array.from(unique)];
  }, [allNotes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allNotes.filter((note) => {
      const matchesCat =
        selectedCategory === 'All' || note.category === selectedCategory;
      const matchesSearch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.takeaway.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [allNotes, selectedCategory, searchQuery]);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const newNote = {
      id: `custom-${Date.now()}`,
      date: dateStr,
      category: category.trim() || 'Learnings',
      title: title.trim(),
      summary: summary.trim(),
      takeaway: takeaway.trim() || summary.trim(),
      content: body
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      isCustom: true,
    };

    setCustomNotes((prev) => [newNote, ...prev]);
    setTitle('');
    setSummary('');
    setTakeaway('');
    setBody('');
    setTagsInput('');
    setIsComposerOpen(false);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(allNotes, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <section id="thinking" className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14">
      <SectionHeader
        num="03"
        title="thinking"
        mutedTitle="& learnings"
        subtitle="My engineering notebook — mental models, debugging lessons, and concepts I'm actively learning across AI/ML, networking, and DSA."
        colorIdx={2}
      />

      {/* Controls Bar: Categories, Search, + Add Thought */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-mono-code rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-black/40 bg-[var(--accent)] text-[var(--accent-text)] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[#c1ff3b] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-56 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="search notes..."
              aria-label="Search thinking and learnings"
              className="font-mono-code w-full rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#c1ff3b] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsComposerOpen(true)}
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/40 bg-[var(--accent)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent-text)] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] transition-transform hover:-translate-y-0.5"
          >
            <Plus className="h-3.5 w-3.5" />
            add thought
          </button>

          {customNotes.length > 0 && (
            <button
              type="button"
              onClick={handleCopyJson}
              title="Copy all notes as JSON to save in portfolioData.js"
              className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:border-[#c1ff3b] hover:text-[var(--text-primary)]"
            >
              {copiedJson ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#c1ff3b]" />
                  copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  export json
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="neo-card rounded-2xl p-8 text-center">
          <p className="font-mono-code text-sm text-[var(--text-muted)]">
            No notes matched your filter. Try clearing the search or add a new thought.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredNotes.map((note) => (
            <article
              key={note.id}
              onClick={() => setActiveNote(note)}
              className="neo-card group flex cursor-pointer flex-col justify-between rounded-2xl p-6 transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-code rounded-full border border-[#c1ff3b]/40 bg-[#c1ff3b]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c1ff3b]">
                    {note.category}
                  </span>
                  <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                    {note.date}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#c1ff3b] transition-colors">
                  {note.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {note.summary}
                </p>

                <div className="mt-4 border-l-2 border-[#c1ff3b] bg-[var(--bg-surface-2)] px-3.5 py-2.5">
                  <div className="font-mono-code flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#c1ff3b]">
                    <Lightbulb className="h-3 w-3" />
                    KEY TAKEAWAY
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]">
                    {note.takeaway}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-code rounded-full border border-[var(--border-color)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono-code inline-flex items-center gap-1 text-[11px] font-semibold text-[#c1ff3b]">
                  <BookOpen className="h-3 w-3" />
                  read note →
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Reader Modal */}
      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveNote(null)}
        >
          <div
            className="neo-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-code rounded-full border border-[#c1ff3b]/40 bg-[#c1ff3b]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c1ff3b]">
                  {activeNote.category}
                </span>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  {activeNote.date}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Close note"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-muted)] hover:border-[#c1ff3b] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="font-display text-2xl font-bold leading-tight text-[var(--text-primary)]">
              {activeNote.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {activeNote.summary}
            </p>

            <div className="my-5 border-l-2 border-[#c1ff3b] bg-[var(--bg-surface-2)] px-4 py-3">
              <div className="font-mono-code text-[10px] font-bold tracking-widest text-[#c1ff3b]">
                KEY TAKEAWAY
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {activeNote.takeaway}
              </p>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[var(--text-primary)]/90">
              {(activeNote.content?.length ? activeNote.content : [activeNote.summary]).map(
                (para, i) => (
                  <p key={i}>{para}</p>
                )
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-dashed border-[var(--border-color)] pt-4">
              {activeNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-code rounded-full border border-[var(--border-color)] px-3 py-1 text-xs text-[var(--text-muted)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Thought Composer Modal */}
      {isComposerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setIsComposerOpen(false)}
        >
          <form
            onSubmit={handleAddNote}
            onClick={(e) => e.stopPropagation()}
            className="neo-card max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Log a New Thought / Learning
              </h3>
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                aria-label="Close composer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-muted)] hover:border-[#c1ff3b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., How ARP resolution actually works on a LAN"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                  >
                    <option value="AI & ML">AI &amp; ML</option>
                    <option value="Networking">Networking</option>
                    <option value="DSA">DSA</option>
                    <option value="Systems">Systems</option>
                    <option value="Mindset">Mindset</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Python, CCNA, Graphs"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Short 1–2 sentence overview of what you learned..."
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Takeaway
                </label>
                <input
                  type="text"
                  value={takeaway}
                  onChange={(e) => setTakeaway(e.target.value)}
                  placeholder="One crisp rule-of-thumb you'll remember"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-mono-code mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Full Notes (optional)
                </label>
                <textarea
                  rows={4}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write your full thinking, mental model, or debugging steps..."
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[#c1ff3b] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                className="font-mono-code rounded-full border border-[var(--border-color)] px-4 py-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                cancel
              </button>
              <button
                type="submit"
                className="font-mono-code rounded-full border border-black/40 bg-[var(--accent)] px-5 py-2 text-xs font-bold text-[var(--accent-text)] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)]"
              >
                save note
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
