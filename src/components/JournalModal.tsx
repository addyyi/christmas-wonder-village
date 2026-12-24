import { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Gift,
  HelpCircle,
  Lock,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ALL_ENCYCLOPEDIA_ENTRIES,
  CHRISTMAS_TIMELINE,
  ENCYCLOPEDIA_CATEGORIES,
  EVIDENCE_META,
  QUIZ_QUESTIONS,
  QUIZ_TOPICS,
  VILLAGE_MISSIONS,
  getEntryById,
  searchEncyclopedia,
} from '../game/encyclopedia';
import { audioEngine } from '../game/audio';
import { runtimeInput, useGameStore } from '../game/store';
import { JournalTab } from '../game/types';
import { PRESENTS_DATA, VILLAGE_LOCATIONS } from '../game/worldData';

const FAST_TRAVEL_POINTS: Record<string, [number, number]> = {
  entrance: [0, 34],
  town_square: [0, 10.5],
  museum: [17.5, -16.5],
  santas_house: [27.5, -2],
  workshop: [-35, -12.5],
  candy_cane_street: [24, 19],
  frozen_lake: [-17.5, 25],
  santas_landing: [28, -17.5],
};

export function JournalModal() {
  const journalOpen = useGameStore((s) => s.journalOpen);
  const journalTab = useGameStore((s) => s.journalTab);
  const journalEntryId = useGameStore((s) => s.journalEntryId);
  const setJournalTab = useGameStore((s) => s.setJournalTab);
  const setJournalEntryId = useGameStore((s) => s.setJournalEntryId);
  const closeJournal = useGameStore((s) => s.closeJournal);

  const unlockedEntryIds = useGameStore((s) => s.unlockedEntryIds);
  const savedEntryIds = useGameStore((s) => s.savedEntryIds);
  const toggleSavedEntry = useGameStore((s) => s.toggleSavedEntry);
  const collectedPresentIds = useGameStore((s) => s.collectedPresentIds);
  const treeLit = useGameStore((s) => s.treeLit);
  const metNpcIds = useGameStore((s) => s.metNpcIds);
  const inspectedExhibitIds = useGameStore((s) => s.inspectedExhibitIds);
  const visitedLocationIds = useGameStore((s) => s.visitedLocationIds);
  const quizAnsweredCorrectIds = useGameStore((s) => s.quizAnsweredCorrectIds);
  const recordQuizCorrect = useGameStore((s) => s.recordQuizCorrect);
  const unlockedAchievementIds = useGameStore((s) => s.unlockedAchievementIds);
  const toysCrafted = useGameStore((s) => s.toysCrafted);
  const reindeerFed = useGameStore((s) => s.reindeerFed);
  const bellRungCount = useGameStore((s) => s.bellRungCount);
  const showGiftHintsOnMap = useGameStore((s) => s.showGiftHintsOnMap);
  const setShowGiftHintsOnMap = useGameStore((s) => s.setShowGiftHintsOnMap);
  const teleportPlayer = useGameStore((s) => s.teleportPlayer);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [depthLevel, setDepthLevel] = useState<1 | 2 | 3>(2);
  const [quizTopic, setQuizTopic] = useState<string>('all');
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});

  const filteredEntries = useMemo(() => {
    const base = searchQuery.trim() ? searchEncyclopedia(searchQuery) : ALL_ENCYCLOPEDIA_ENTRIES;
    if (selectedCat === 'all') return base;
    if (selectedCat === 'saved') return base.filter((e) => savedEntryIds.includes(e.id));
    if (selectedCat === 'unlocked') return base.filter((e) => unlockedEntryIds.includes(e.id));
    return base.filter((e) => e.category === selectedCat);
  }, [searchQuery, selectedCat, savedEntryIds, unlockedEntryIds]);

  const activeEntry = useMemo(() => {
    if (journalEntryId) return getEntryById(journalEntryId) ?? filteredEntries[0] ?? ALL_ENCYCLOPEDIA_ENTRIES[0];
    return filteredEntries[0] ?? ALL_ENCYCLOPEDIA_ENTRIES[0];
  }, [journalEntryId, filteredEntries]);

  const filteredQuestions = useMemo(
    () => (quizTopic === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.topic === quizTopic)),
    [quizTopic]
  );

  if (!journalOpen) return null;

  const tabs: { id: JournalTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'encyclopedia', label: 'Encyclopedia', icon: BookOpen },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'missions', label: 'Missions', icon: Compass },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle },
    { id: 'discoveries', label: 'Discoveries', icon: Sparkles },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'map', label: 'Map', icon: MapPin },
  ];

  const getMissionProgress = (id: string) => {
    switch (id) {
      case 'mission_presents': return collectedPresentIds.length;
      case 'mission_ceremony': return treeLit ? 1 : 0;
      case 'mission_meet_crew': return metNpcIds.length;
      case 'mission_museum': return inspectedExhibitIds.length;
      case 'mission_scholar': return quizAnsweredCorrectIds.length;
      case 'mission_workshop': return Math.min(3, toysCrafted);
      case 'mission_reindeer': return Math.min(1, reindeerFed);
      default: return 0;
    }
  };

  return (
    <div className="cwv-modal-backdrop cwv-journal-backdrop" onClick={closeJournal}>
      <div className="cwv-journal-shell" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Christmas Encyclopedia and Journal">
        {/* Header */}
        <header className="cwv-journal-header">
          <div>
            <div className="cwv-card-eyebrow">CHRISTMAS WONDER VILLAGE</div>
            <h2 className="cwv-journal-title">JOURNAL &amp; ENCYCLOPEDIA</h2>
          </div>
          <div className="cwv-journal-stats">
            <span>{unlockedEntryIds.length}/{ALL_ENCYCLOPEDIA_ENTRIES.length} Entries</span>
            <span>{collectedPresentIds.length}/{PRESENTS_DATA.length} Gifts</span>
            <span>{quizAnsweredCorrectIds.length}/{QUIZ_QUESTIONS.length} Quiz</span>
            <button type="button" className="cwv-icon-btn" onClick={closeJournal} aria-label="Close Journal">
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Tab Bar */}
        <nav className="cwv-journal-tabs" aria-label="Journal Sections">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`cwv-jtab ${journalTab === t.id ? 'active' : ''}`}
                onClick={() => {
                  audioEngine.playInteract();
                  setJournalTab(t.id);
                }}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Body */}
        <div className="cwv-journal-body">
          {/* ============== ENCYCLOPEDIA ============== */}
          {journalTab === 'encyclopedia' && (
            <div className="cwv-enc-layout">
              <aside className="cwv-enc-sidebar">
                <div className="cwv-search-box">
                  <Search size={14} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search history, Santa, India..."
                    aria-label="Search Encyclopedia"
                  />
                </div>
                <div className="cwv-cat-chips">
                  <button
                    type="button"
                    className={`cwv-chip ${selectedCat === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedCat('all')}
                  >
                    All ({ALL_ENCYCLOPEDIA_ENTRIES.length})
                  </button>
                  <button
                    type="button"
                    className={`cwv-chip ${selectedCat === 'unlocked' ? 'active' : ''}`}
                    onClick={() => setSelectedCat('unlocked')}
                  >
                    Unlocked ({unlockedEntryIds.length})
                  </button>
                  <button
                    type="button"
                    className={`cwv-chip ${selectedCat === 'saved' ? 'active' : ''}`}
                    onClick={() => setSelectedCat('saved')}
                  >
                    Saved ({savedEntryIds.length})
                  </button>
                  {ENCYCLOPEDIA_CATEGORIES.filter((c) => c.id !== 'timeline').map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`cwv-chip ${selectedCat === c.id ? 'active' : ''}`}
                      onClick={() => setSelectedCat(c.id)}
                    >
                      {c.code}. {c.shortTitle}
                    </button>
                  ))}
                </div>
                <div className="cwv-enc-list">
                  {filteredEntries.map((entry) => {
                    const unlocked = unlockedEntryIds.includes(entry.id);
                    const ev = EVIDENCE_META[entry.evidenceClass];
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        className={`cwv-enc-item ${activeEntry?.id === entry.id ? 'active' : ''}`}
                        onClick={() => setJournalEntryId(entry.id)}
                      >
                        <div className="cwv-enc-item-top">
                          <span className="cwv-enc-item-title">
                            {entry.countryCode ? `[${entry.countryCode}] ` : ''}
                            {entry.title}
                          </span>
                          {unlocked ? (
                            <CheckCircle2 size={13} className="cwv-gold-icon" />
                          ) : (
                            <Lock size={12} style={{ opacity: 0.45, flexShrink: 0 }} />
                          )}
                        </div>
                        <span className="cwv-ev-dot" style={{ color: ev.color }}>
                          &bull; {ev.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                  {filteredEntries.length === 0 && (
                    <div className="cwv-empty-state">No matching entries found.</div>
                  )}
                </div>
              </aside>

              <article className="cwv-enc-reader">
                {activeEntry && (() => {
                  const ev = EVIDENCE_META[activeEntry.evidenceClass];
                  const secEv = activeEntry.secondaryClass ? EVIDENCE_META[activeEntry.secondaryClass] : null;
                  const saved = savedEntryIds.includes(activeEntry.id);
                  const unlocked = unlockedEntryIds.includes(activeEntry.id);
                  return (
                    <>
                      <div className="cwv-reader-meta">
                        <span className="cwv-ev-badge" style={{ borderColor: ev.color, color: ev.color }}>
                          {ev.label}
                        </span>
                        {secEv && (
                          <span className="cwv-ev-badge" style={{ borderColor: secEv.color, color: secEv.color }}>
                            {secEv.label}
                          </span>
                        )}
                        <span className="cwv-period-tag">{activeEntry.historicalPeriod}</span>
                        <button
                          type="button"
                          className={`cwv-save-btn ${saved ? 'saved' : ''}`}
                          onClick={() => toggleSavedEntry(activeEntry.id)}
                        >
                          <Bookmark size={13} />
                          <span>{saved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>

                      <h3 className="cwv-reader-title">{activeEntry.title}</h3>
                      <p className="cwv-reader-summary">{activeEntry.summary}</p>
                      {!unlocked && activeEntry.unlockHint && (
                        <div className="cwv-unlock-hint">
                          In-game discovery hint: {activeEntry.unlockHint}
                        </div>
                      )}

                      {/* 3-Level Depth Switcher */}
                      <div className="cwv-depth-bar" role="tablist" aria-label="Reading Depth">
                        <button
                          type="button"
                          className={`cwv-depth-btn ${depthLevel === 1 ? 'active' : ''}`}
                          onClick={() => setDepthLevel(1)}
                        >
                          Level 1 &bull; Quick Fact
                        </button>
                        <button
                          type="button"
                          className={`cwv-depth-btn ${depthLevel === 2 ? 'active' : ''}`}
                          onClick={() => setDepthLevel(2)}
                        >
                          Level 2 &bull; Explore
                        </button>
                        <button
                          type="button"
                          className={`cwv-depth-btn ${depthLevel === 3 ? 'active' : ''}`}
                          onClick={() => setDepthLevel(3)}
                        >
                          Level 3 &bull; Deep History
                        </button>
                      </div>

                      <div className="cwv-quick-callout">
                        <strong>Quick Fact:</strong> {activeEntry.quickFact}
                      </div>

                      {depthLevel >= 2 && (
                        <div className="cwv-reader-section">
                          <h4>Explore</h4>
                          {activeEntry.explore.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      )}

                      {depthLevel >= 3 && (
                        <div className="cwv-reader-section">
                          <h4>Deep History &amp; Context</h4>
                          {activeEntry.deepHistory.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                          <p className="cwv-ev-note">
                            <strong>Classification note:</strong> {ev.description}
                          </p>
                        </div>
                      )}

                      {activeEntry.keyDates && activeEntry.keyDates.length > 0 && (
                        <div className="cwv-reader-section">
                          <h4>Key Dates</h4>
                          <ul className="cwv-date-list">
                            {activeEntry.keyDates.map((d, i) => (
                              <li key={i}>
                                <strong>{d.date}</strong> ({d.certainty}): {d.event}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="cwv-reader-section">
                        <h4>Interesting Facts</h4>
                        <ul className="cwv-fact-list">
                          {activeEntry.interestingFacts.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                      </div>

                      {activeEntry.relatedIds.length > 0 && (
                        <div className="cwv-reader-section">
                          <h4>Related Topics</h4>
                          <div className="cwv-related-row">
                            {activeEntry.relatedIds.map((rid) => {
                              const rel = getEntryById(rid);
                              if (!rel) return null;
                              return (
                                <button
                                  key={rid}
                                  type="button"
                                  className="cwv-chip"
                                  onClick={() => setJournalEntryId(rid)}
                                >
                                  {rel.title}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="cwv-reader-sources">
                        <strong>Sources (verified {activeEntry.verifiedDate}):</strong>{' '}
                        {activeEntry.sources.map((s, i) => (
                          <a
                            key={i}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="cwv-source-link"
                          >
                            {s.name} <ExternalLink size={11} />
                          </a>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </article>
            </div>
          )}

          {/* ============== TIMELINE ============== */}
          {journalTab === 'timeline' && (
            <div className="cwv-timeline-list">
              {CHRISTMAS_TIMELINE.map((m) => {
                const ev = EVIDENCE_META[m.evidenceClass];
                return (
                  <div key={m.id} className="cwv-tl-card">
                    <div className="cwv-tl-year">
                      <span>{m.yearLabel}</span>
                      <small>{m.certainty}</small>
                    </div>
                    <div className="cwv-tl-content">
                      <div className="cwv-tl-top">
                        <h4>{m.title}</h4>
                        <span className="cwv-ev-badge" style={{ borderColor: ev.color, color: ev.color }}>
                          {ev.shortLabel}
                        </span>
                      </div>
                      <p>{m.description}</p>
                      <p className="cwv-tl-sig"><strong>Why it matters:</strong> {m.significance}</p>
                      <div className="cwv-tl-foot">
                        <a href={m.source.url} target="_blank" rel="noreferrer" className="cwv-source-link">
                          {m.source.name} <ExternalLink size={11} />
                        </a>
                        {m.relatedEntryId && (
                          <button
                            type="button"
                            className="cwv-chip"
                            onClick={() => {
                              setJournalEntryId(m.relatedEntryId!);
                              setJournalTab('encyclopedia');
                            }}
                          >
                            Read Full Entry
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ============== MISSIONS ============== */}
          {journalTab === 'missions' && (
            <div className="cwv-grid-2">
              {VILLAGE_MISSIONS.map((m) => {
                const prog = Math.min(m.targetCount, getMissionProgress(m.id));
                const done = prog >= m.targetCount;
                return (
                  <div key={m.id} className={`cwv-info-card ${done ? 'done' : ''}`}>
                    <div className="cwv-info-card-top">
                      <h4>{m.title}</h4>
                      <span className="cwv-mission-count">
                        {done ? 'COMPLETE' : `${prog} / ${m.targetCount}`}
                      </span>
                    </div>
                    <p>{m.shortDesc}</p>
                    <div className="cwv-presents-bar" style={{ width: '100%' }}>
                      <div className="cwv-presents-fill" style={{ width: `${(prog / m.targetCount) * 100}%` }} />
                    </div>
                    <div className="cwv-info-foot">
                      <span>{m.locationLabel}</span>
                      <span>Reward: {m.rewardText}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ============== QUIZ ============== */}
          {journalTab === 'quiz' && (
            <div className="cwv-quiz-wrap">
              <div className="cwv-cat-chips" style={{ marginBottom: 14 }}>
                <button
                  type="button"
                  className={`cwv-chip ${quizTopic === 'all' ? 'active' : ''}`}
                  onClick={() => setQuizTopic('all')}
                >
                  All Topics ({QUIZ_QUESTIONS.length})
                </button>
                {QUIZ_TOPICS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`cwv-chip ${quizTopic === t.id ? 'active' : ''}`}
                    onClick={() => setQuizTopic(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="cwv-quiz-list">
                {filteredQuestions.map((q) => {
                  const chosen = quizSelections[q.id];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === q.correctIndex;
                  const ev = EVIDENCE_META[q.evidenceClass];
                  return (
                    <div key={q.id} className="cwv-quiz-card">
                      <div className="cwv-tl-top">
                        <h4>{q.question}</h4>
                        <span className="cwv-ev-badge" style={{ borderColor: ev.color, color: ev.color }}>
                          {ev.shortLabel}
                        </span>
                      </div>
                      <div className="cwv-quiz-options">
                        {q.options.map((opt, idx) => {
                          let cls = 'cwv-quiz-opt';
                          if (answered) {
                            if (idx === q.correctIndex) cls += ' correct';
                            else if (idx === chosen) cls += ' wrong';
                          }
                          return (
                            <button
                              key={idx}
                              type="button"
                              className={cls}
                              onClick={() => {
                                if (answered) return;
                                setQuizSelections((prev) => ({ ...prev, [q.id]: idx }));
                                if (idx === q.correctIndex) {
                                  audioEngine.playPresentCollect();
                                  recordQuizCorrect(q.id);
                                } else {
                                  audioEngine.playInteract();
                                }
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`cwv-quiz-explain ${isCorrect ? 'ok' : 'bad'}`}>
                          <strong>{isCorrect ? 'Correct!' : 'Not quite:'}</strong> {q.explanation}
                          <div className="cwv-quiz-src">Source: {q.sourceName}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============== DISCOVERIES ============== */}
          {journalTab === 'discoveries' && (
            <div className="cwv-grid-2">
              <div className="cwv-info-card">
                <h4>Locations Explored ({visitedLocationIds.length}/{VILLAGE_LOCATIONS.length})</h4>
                <div className="cwv-related-row">
                  {VILLAGE_LOCATIONS.map((loc) => (
                    <span
                      key={loc.id}
                      className={`cwv-chip ${visitedLocationIds.includes(loc.id) ? 'active' : ''}`}
                    >
                      {loc.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="cwv-info-card">
                <h4>Hidden Gift Clues ({collectedPresentIds.length}/{PRESENTS_DATA.length})</h4>
                <ul className="cwv-fact-list">
                  {PRESENTS_DATA.map((p) => (
                    <li key={p.id} style={{ opacity: collectedPresentIds.includes(p.id) ? 0.65 : 1 }}>
                      <strong>{p.label}:</strong>{' '}
                      {collectedPresentIds.includes(p.id) ? 'FOUND ✓' : p.clue}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cwv-info-card">
                <h4>Characters Met ({metNpcIds.length}/4)</h4>
                <p>
                  {['santa', 'mrs_claus', 'elf_workshop', 'elf_stable']
                    .map((id) =>
                      `${id === 'santa' ? 'Santa Claus' : id === 'mrs_claus' ? 'Mrs. Claus' : id === 'elf_workshop' ? 'Workshop Elf' : 'Stable Elf'}: ${metNpcIds.includes(id) ? 'Met ✓' : 'Unmet'}`
                    )
                    .join(' • ')}
                </p>
              </div>
              <div className="cwv-info-card">
                <h4>Christmas Simulator Activities</h4>
                <p>
                  Toys Crafted: <strong>{toysCrafted}</strong> / 3 &bull; Reindeer Fed:{' '}
                  <strong>{reindeerFed}</strong> &bull; Wishing Bell Rung:{' '}
                  <strong>{bellRungCount}</strong>
                </p>
              </div>
              <div className="cwv-info-card">
                <h4>Bookmarked Entries ({savedEntryIds.length})</h4>
                <div className="cwv-related-row">
                  {savedEntryIds.length === 0 && <span className="cwv-card-muted">Bookmark any entry inside the Encyclopedia tab.</span>}
                  {savedEntryIds.map((sid) => {
                    const e = getEntryById(sid);
                    if (!e) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        className="cwv-chip active"
                        onClick={() => {
                          setJournalEntryId(sid);
                          setJournalTab('encyclopedia');
                        }}
                      >
                        {e.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============== ACHIEVEMENTS ============== */}
          {journalTab === 'achievements' && (
            <div className="cwv-grid-2">
              {ACHIEVEMENTS.map((a) => {
                const ok = unlockedAchievementIds.includes(a.id);
                return (
                  <div key={a.id} className={`cwv-info-card ${ok ? 'done' : ''}`}>
                    <div className="cwv-info-card-top">
                      <h4>{a.title}</h4>
                      <span className="cwv-mission-count">{ok ? 'UNLOCKED' : 'LOCKED'}</span>
                    </div>
                    <p>{a.description}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* ============== INTERACTIVE MAP ============== */}
          {journalTab === 'map' && (
            <div className="cwv-map-layout">
              <div className="cwv-map-canvas">
                <svg viewBox="-60 -52 120 112" className="cwv-map-svg" aria-label="Village Map">
                  {/* Frozen Lake */}
                  <ellipse cx="-28" cy="25" rx="14.5" ry="11.2" fill="#2c4f73" stroke="#6d99c4" strokeWidth="0.6" />
                  {/* Creek */}
                  <path d="M -23 -42 Q -26 -15 -24 18" stroke="#3c6791" strokeWidth="3.5" fill="none" />
                  {/* Roads */}
                  <line x1="0" y1="42" x2="0" y2="-24" stroke="#8592a1" strokeWidth="2.4" strokeDasharray="2 1.2" />
                  <circle cx="0" cy="0" r="10.5" fill="none" stroke="#8592a1" strokeWidth="2" />
                  <line x1="6" y1="-10" x2="17.5" y2="-24" stroke="#8592a1" strokeWidth="1.8" />
                  <line x1="10" y1="-1" x2="34" y2="-2" stroke="#8592a1" strokeWidth="1.8" />
                  <line x1="8" y1="5" x2="26" y2="22" stroke="#8592a1" strokeWidth="1.8" />
                  <line x1="-10" y1="-4" x2="-34" y2="-20" stroke="#8592a1" strokeWidth="1.8" />
                  <line x1="10" y1="-6" x2="34" y2="-22" stroke="#8592a1" strokeWidth="1.8" />

                  {/* Optional gift hint search rings (preserves exploration by default) */}
                  {showGiftHintsOnMap &&
                    PRESENTS_DATA.filter((p) => !collectedPresentIds.includes(p.id)).map((p) => {
                      const loc = VILLAGE_LOCATIONS.find((l) => l.id === p.locationId);
                      const cx = loc ? loc.center[0] : p.position[0];
                      const cy = loc ? loc.center[1] : p.position[2];
                      return (
                        <circle
                          key={p.id}
                          cx={cx}
                          cy={cy}
                          r="9.5"
                          fill="rgba(227, 83, 83, 0.14)"
                          stroke="#e35353"
                          strokeWidth="0.6"
                          strokeDasharray="1.8 1.2"
                        />
                      );
                    })}

                  {/* Locations */}
                  {VILLAGE_LOCATIONS.map((loc) => (
                    <g
                      key={loc.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        const pt = FAST_TRAVEL_POINTS[loc.id];
                        if (pt) {
                          audioEngine.playSleighBells();
                          teleportPlayer(pt[0], pt[1]);
                        }
                      }}
                    >
                      <circle
                        cx={loc.center[0]}
                        cy={loc.center[1]}
                        r={loc.id === 'town_square' ? 3.2 : 2.3}
                        fill={visitedLocationIds.includes(loc.id) ? '#dfbe78' : '#7b8fa6'}
                        stroke="#0b1422"
                        strokeWidth="0.6"
                      />
                      <text
                        x={loc.center[0]}
                        y={loc.center[1] - 3.6}
                        textAnchor="middle"
                        fill="#e8eef5"
                        fontSize="2.7"
                        fontWeight="600"
                      >
                        {loc.name.replace('CHRISTMAS ', '').replace("SANTA'S ", '')}
                      </text>
                    </g>
                  ))}

                  {/* Player Marker */}
                  <circle
                    cx={runtimeInput.playerX}
                    cy={runtimeInput.playerZ}
                    r="2.0"
                    fill="#52f0b5"
                    stroke="#07121e"
                    strokeWidth="0.6"
                  />
                </svg>
                <div className="cwv-map-legend">
                  <span><i style={{ background: '#52f0b5' }} /> You</span>
                  <span><i style={{ background: '#dfbe78' }} /> Visited (click to travel)</span>
                  {showGiftHintsOnMap && <span><i style={{ background: '#e35353' }} /> Gift Search Zone</span>}
                </div>
              </div>
              <div className="cwv-map-list">
                <h4>Exploration Aids</h4>
                <button
                  type="button"
                  className={`cwv-menu-btn ${showGiftHintsOnMap ? 'cwv-menu-btn-primary' : ''}`}
                  onClick={() => {
                    audioEngine.playInteract();
                    setShowGiftHintsOnMap(!showGiftHintsOnMap);
                  }}
                >
                  <Gift size={13} />
                  <span>{showGiftHintsOnMap ? 'Hide Gift Hints' : 'Show Gift Hints on Map'}</span>
                </button>
                <h4 style={{ marginTop: 10 }}>Fast Travel</h4>
                {VILLAGE_LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className="cwv-menu-btn"
                    onClick={() => {
                      const pt = FAST_TRAVEL_POINTS[loc.id];
                      if (pt) {
                        audioEngine.playSleighBells();
                        teleportPlayer(pt[0], pt[1]);
                      }
                    }}
                  >
                    <MapPin size={13} />
                    <span>{loc.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
