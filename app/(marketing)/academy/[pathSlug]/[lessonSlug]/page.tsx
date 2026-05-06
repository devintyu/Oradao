'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useState, useEffect, use } from 'react';
import { ACADEMY_PATHS } from '@/content/academy/paths';
import { getLessonsByPath, getLessonBySlug } from '@/content/academy';
import { useSubscriptionTier } from '@/lib/hooks/use-subscription-tier';
import { canAccessTier, type Tier } from '@/lib/academy/access';

function markdownToHtml(md: string): string {
  const lines = md.split('\n');
  const processed: string[] = [];
  let i = 0;

  while (i < lines.length) {
    if (
      lines[i]?.includes('|') &&
      lines[i + 1]?.match(/^\|[\s\-:|]+\|/)
    ) {
      const headerCells = lines[i].split('|').filter(c => c.trim()).map(c => c.trim());
      i += 2;

      const rows: string[][] = [];
      while (i < lines.length && lines[i]?.includes('|') && !lines[i].match(/^\s*$/)) {
        rows.push(lines[i].split('|').filter(c => c.trim()).map(c => c.trim()));
        i++;
      }

      let table = '<div class="overflow-x-auto my-6"><table class="w-full text-sm border-collapse border border-[rgba(196,152,40,0.15)]">';
      table += '<thead><tr>';
      for (const h of headerCells) {
        table += `<th class="border border-[rgba(196,152,40,0.2)] bg-[rgba(196,152,40,0.08)] text-gold px-3 py-2 text-left font-cinzel text-xs">${h}</th>`;
      }
      table += '</tr></thead><tbody>';
      for (const row of rows) {
        table += '<tr class="border-b border-[rgba(196,152,40,0.08)]">';
        for (let c = 0; c < headerCells.length; c++) {
          table += `<td class="border border-[rgba(196,152,40,0.1)] text-[rgba(240,232,212,0.8)] px-3 py-2 text-sm">${row[c] ?? ''}</td>`;
        }
        table += '</tr>';
      }
      table += '</tbody></table></div>';
      processed.push(table);
    } else {
      processed.push(lines[i]);
      i++;
    }
  }

  return processed.join('\n')
    .replace(/^### (.+)$/gm, '<h3 class="font-cinzel text-cream text-base mt-7 mb-3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-cinzel text-gold text-lg mt-10 mb-4 border-b border-[rgba(196,152,40,0.15)] pb-2">$1</h2>')
    .replace(/^# (.+)$/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-cream font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="text-gold italic">$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-[rgba(196,152,40,0.1)] text-gold px-1.5 py-0.5 text-sm font-mono rounded">$1</code>')
    .replace(/^\- (.+)$/gm, '<li class="flex items-start gap-2 text-[rgba(240,232,212,0.8)] mb-2"><span class="text-jade mt-1 flex-shrink-0 text-xs">◆</span><span>$1</span></li>')
    .replace(/(<li[\s\S]+?<\/li>)+/g, (m) => `<ul class="space-y-1 my-4 ml-2">${m}</ul>`)
    .replace(/^(?!<[htud\[])(.+\S.*)$/gm, '<p class="text-[rgba(240,232,212,0.8)] leading-relaxed mb-4">$1</p>')
    .replace(/<p[^>]*>\s*<\/p>/g, '');
}

export default function LessonPage({ params }: { params: Promise<{ pathSlug: string; lessonSlug: string }> }) {
  const { pathSlug, lessonSlug } = use(params);

  const path = ACADEMY_PATHS.find(p => p.slug === pathSlug);
  const lesson = getLessonBySlug(lessonSlug);
  if (!path || !lesson) notFound();

  const allLessons = getLessonsByPath(pathSlug);
  const currentIdx = allLessons.findIndex(l => l.slug === lessonSlug);
  const prev = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const next = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const { tier, loading: tierLoading } = useSubscriptionTier();
  const hasAccess = tierLoading || canAccessTier(tier, lesson.accessTier as Tier);

  const [quizActive, setQuizActive] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const quiz = lesson.quiz;
  const currentQ = quiz[qIdx];
  const score = answers.filter((a, i) => a === quiz[i].answer).length;

  function handleAnswer(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = [...answers, idx];
      setAnswers(newAnswers);
      if (qIdx + 1 < quiz.length) {
        setQIdx(q => q + 1);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 900);
  }

  // Track view
  useEffect(() => {
    fetch(`/api/academy/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonSlug, action: 'view' }),
    }).catch(() => {});
  }, [lessonSlug]);

  return (
    <div className="min-h-screen bg-deep text-cream">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.95)] backdrop-blur-sm px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
          <span className="font-cinzel text-cream text-sm hidden sm:block">OraDao</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href={`/academy/${pathSlug}`} className="text-[rgba(240,232,212,0.6)] text-sm hover:text-gold transition-colors hidden md:block font-cinzel">
            ← {path.title}
          </Link>
          <Link href="/reading/free" className="bg-gold text-deep px-4 py-1.5 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">
            Free Reading
          </Link>
        </div>
      </nav>

      <article className="pt-20 max-w-3xl mx-auto px-6 py-16">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="flex items-center gap-2 text-xs text-[rgba(240,232,212,0.45)] mb-8 flex-wrap">
          <Link href="/academy" className="hover:text-gold transition-colors">Academy</Link>
          <span>›</span>
          <Link href={`/academy/${pathSlug}`} className="hover:text-gold transition-colors">{path.title}</Link>
          <span>›</span>
          <span className="text-[rgba(240,232,212,0.7)]">Lesson {currentIdx + 1}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-jade text-xs font-cinzel border border-[rgba(61,139,111,0.3)] px-2 py-0.5">
              {lesson.accessTier === 'free' ? 'Free Lesson' : lesson.accessTier.charAt(0).toUpperCase() + lesson.accessTier.slice(1) + '+'}
            </span>
            <span className="text-[rgba(240,232,212,0.4)] text-xs">{lesson.estimatedMinutes} min read</span>
          </div>
          <h1 className="font-cinzel text-cream text-2xl md:text-3xl leading-tight mb-4">{lesson.title}</h1>
          {lesson.summary && (
            <p className="text-[rgba(240,232,212,0.65)] leading-relaxed italic border-l-2 border-gold pl-4">
              {lesson.summary}
            </p>
          )}
        </header>

        {/* Access Gate */}
        {!hasAccess && (
          <div className="oracle-card rounded-sm p-8 text-center my-8 border-[rgba(196,152,40,0.3)]">
            <div className="text-4xl mb-4">🔒</div>
            <div className="font-cinzel text-cream text-xl mb-2">Premium Lesson</div>
            <p className="text-[rgba(240,232,212,0.65)] text-sm mb-2 leading-relaxed">
              This lesson requires a <span className="text-gold font-cinzel">{lesson.accessTier === 'oracle' ? 'Oracle' : lesson.accessTier === 'initiate' ? 'Initiate' : 'Seeker'}</span> membership or above.
            </p>
            <p className="text-[rgba(240,232,212,0.5)] text-xs mb-6">
              {tier === 'free'
                ? 'Sign up for a membership to unlock this and all premium academy lessons.'
                : `Your current plan is ${tier.charAt(0).toUpperCase() + tier.slice(1)}. Upgrade to access this content.`}
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/pricing" className="bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
                View Membership Plans →
              </Link>
              <Link href={`/academy/${pathSlug}`} className="border border-[rgba(196,152,40,0.3)] text-gold px-6 py-3 font-cinzel text-sm hover:border-gold transition-all">
                ← Back to Course
              </Link>
            </div>
          </div>
        )}

        {/* Content */}
        {hasAccess && <div dangerouslySetInnerHTML={{ __html: markdownToHtml(lesson.content) }} />}

        {/* Key Takeaways */}
        {hasAccess && lesson.keyTakeaways.length > 0 && (
          <div className="oracle-card rounded-sm p-6 my-10 border-[rgba(61,139,111,0.3)]">
            <div className="font-cinzel text-jade text-sm mb-4 tracking-wider uppercase">Key Takeaways</div>
            <ul className="space-y-2">
              {lesson.keyTakeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[rgba(240,232,212,0.8)]">
                  <span className="text-jade flex-shrink-0 mt-0.5">◆</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quiz */}
        {hasAccess && quiz.length > 0 && !quizActive && !showResult && (
          <div className="oracle-card rounded-sm p-6 my-8 text-center">
            <div className="font-noto-sc text-gold text-2xl mb-2">測驗</div>
            <div className="font-cinzel text-cream mb-2">Quick Knowledge Check</div>
            <p className="text-[rgba(240,232,212,0.6)] text-sm mb-5">{quiz.length} questions · takes about 1 minute</p>
            <button
              onClick={() => setQuizActive(true)}
              className="bg-gold text-deep px-8 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
            >
              Take the Quiz →
            </button>
          </div>
        )}

        {hasAccess && quizActive && !showResult && currentQ && (
          <div className="oracle-card rounded-sm p-6 my-8">
            <div className="flex items-center justify-between mb-5">
              <div className="font-cinzel text-gold text-xs tracking-wider uppercase">Question {qIdx + 1} of {quiz.length}</div>
              <div className="flex gap-1">
                {quiz.map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i < qIdx ? 'bg-jade' : i === qIdx ? 'bg-gold' : 'bg-[rgba(196,152,40,0.2)]'}`} />
                ))}
              </div>
            </div>
            <p className="font-cinzel text-cream text-base mb-6 leading-relaxed">{currentQ.q}</p>
            <div className="space-y-3">
              {currentQ.options.map((opt, i) => {
                const isCorrect = i === currentQ.answer;
                const isSelected = i === selected;
                let cls = 'w-full text-left p-4 border rounded-sm text-sm transition-all font-cinzel ';
                if (selected === null) {
                  cls += 'border-[rgba(196,152,40,0.2)] text-[rgba(240,232,212,0.8)] hover:border-gold hover:text-cream cursor-pointer';
                } else if (isCorrect) {
                  cls += 'border-jade text-jade bg-[rgba(61,139,111,0.1)] cursor-default';
                } else if (isSelected) {
                  cls += 'border-[rgba(194,90,42,0.5)] text-[rgba(194,90,42,0.8)] bg-[rgba(194,90,42,0.08)] cursor-default';
                } else {
                  cls += 'border-[rgba(196,152,40,0.1)] text-[rgba(240,232,212,0.4)] cursor-default';
                }
                return (
                  <button key={i} className={cls} onClick={() => handleAnswer(i)}>
                    <span className="mr-3 text-xs opacity-60">{String.fromCharCode(65 + i)}.</span>{opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {hasAccess && showResult && (
          <div className="oracle-card rounded-sm p-6 my-8 text-center">
            <div className={`text-5xl mb-4 ${score === quiz.length ? 'text-jade' : score >= quiz.length / 2 ? 'text-gold' : 'text-[rgba(240,232,212,0.5)]'}`}>
              {score === quiz.length ? '✦' : score >= quiz.length / 2 ? '◈' : '◇'}
            </div>
            <div className="font-cinzel text-cream text-xl mb-2">{score}/{quiz.length} Correct</div>
            <p className="text-[rgba(240,232,212,0.6)] text-sm mb-5">
              {score === quiz.length ? 'Perfect — the Oracle acknowledges your mastery.' : score >= quiz.length / 2 ? 'Good foundation. Continue to the next lesson.' : 'Review the lesson once more to deepen your understanding.'}
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              {next ? (
                <Link href={`/academy/${pathSlug}/${next.slug}`}
                  className="bg-gold text-deep px-6 py-2.5 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
                  Next Lesson →
                </Link>
              ) : (
                <Link href="/reading/free"
                  className="bg-gold text-deep px-6 py-2.5 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all">
                  Apply in Your Reading →
                </Link>
              )}
              <button onClick={() => { setQuizActive(false); setShowResult(false); setQIdx(0); setSelected(null); setAnswers([]); }}
                className="border border-[rgba(196,152,40,0.3)] text-gold px-4 py-2.5 font-cinzel text-sm hover:border-gold transition-all">
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Oracle CTA */}
        <div className="oracle-card rounded-sm p-6 text-center my-8">
          <p className="text-[rgba(240,232,212,0.65)] text-sm mb-4 leading-relaxed">
            See everything you just learned applied to your own chart — free.
          </p>
          <Link href="/reading/free"
            className="inline-block border border-[rgba(196,152,40,0.4)] text-gold px-6 py-2.5 font-cinzel text-sm hover:border-gold hover:bg-[rgba(196,152,40,0.05)] transition-all">
            Get Your Free Oracle Reading →
          </Link>
        </div>

        {/* Prev / Next Navigation */}
        <div className="flex justify-between gap-4 mt-8 pt-8 border-t border-[rgba(196,152,40,0.1)]">
          {prev ? (
            <Link href={`/academy/${pathSlug}/${prev.slug}`}
              className="flex items-center gap-2 text-[rgba(240,232,212,0.6)] hover:text-gold transition-colors text-sm font-cinzel max-w-[45%]">
              <span className="flex-shrink-0">←</span>
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/academy/${pathSlug}/${next.slug}`}
              className="flex items-center gap-2 text-[rgba(240,232,212,0.6)] hover:text-gold transition-colors text-sm font-cinzel max-w-[45%] text-right ml-auto">
              <span className="truncate">{next.title}</span>
              <span className="flex-shrink-0">→</span>
            </Link>
          ) : <div />}
        </div>
      </article>
    </div>
  );
}
