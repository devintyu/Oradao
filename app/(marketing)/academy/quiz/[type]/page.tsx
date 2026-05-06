'use client';

import Link from 'next/link';
import { useState, use } from 'react';
import { STANDALONE_QUIZZES } from '@/content/academy/quizzes';

type Phase = 'start' | 'questions' | 'email' | 'result';

export default function QuizPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params);
  const quiz = STANDALONE_QUIZZES.find(q => q.slug === type);

  const [phase, setPhase] = useState<Phase>('start');
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resultKey, setResultKey] = useState<string | null>(null);

  if (!quiz) {
    return (
      <div className="min-h-screen bg-deep flex items-center justify-center">
        <div className="text-center">
          <div className="font-noto-sc text-gold text-4xl mb-4">神諭</div>
          <p className="font-cinzel text-cream mb-4">Quiz not found</p>
          <Link href="/academy" className="text-gold hover:underline font-cinzel text-sm">← Back to Academy</Link>
        </div>
      </div>
    );
  }

  const currentQ = quiz.questions[qIdx];
  const progress = ((qIdx) / quiz.questions.length) * 100;

  function handleAnswer(value: string) {
    if (selected !== null || !quiz || !currentQ) return;
    setSelected(value);
    setTimeout(() => {
      const newAnswers = { ...answers, [currentQ.id]: value };
      setAnswers(newAnswers);
      if (qIdx + 1 < quiz.questions.length) {
        setQIdx(i => i + 1);
        setSelected(null);
      } else {
        setPhase('email');
      }
    }, 700);
  }

  function computeResult(): string {
    const counts: Record<string, number> = {};
    Object.values(answers).forEach(v => { counts[v] = (counts[v] ?? 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] ?? Object.keys(quiz?.results ?? {})[0] ?? '';
  }

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const key = computeResult();

    try {
      await fetch('/api/academy/quiz-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizType: type, answers, result: key, email }),
      });
    } catch { /* non-blocking */ }

    setResultKey(key);
    setPhase('result');
    setSubmitting(false);
  }

  const result = resultKey ? quiz.results[resultKey] : null;

  return (
    <div className="min-h-screen bg-deep text-cream flex flex-col">
      {/* Nav */}
      <nav className="border-b border-[rgba(196,152,40,0.1)] bg-[rgba(7,7,12,0.98)] px-6 py-4 flex items-center justify-between flex-shrink-0">
        <Link href="/academy" className="flex items-center gap-3">
          <span className="font-noto-sc text-gold text-xl">神諭之道</span>
        </Link>
        <Link href="/reading/free" className="bg-gold text-deep px-4 py-1.5 text-sm font-cinzel font-bold hover:bg-[#d4a830] transition-all">
          Free Reading
        </Link>
      </nav>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">

          {/* START */}
          {phase === 'start' && (
            <div className="oracle-card rounded-sm p-8 text-center">
              <div className="font-noto-sc text-gold text-3xl mb-4">測驗</div>
              <h1 className="font-cinzel text-cream text-xl mb-3">{quiz.title}</h1>
              <p className="text-[rgba(240,232,212,0.65)] text-sm mb-2">{quiz.description}</p>
              <p className="text-[rgba(240,232,212,0.45)] text-xs mb-8">
                {quiz.questions.length} questions · ~{quiz.estimatedMinutes} minutes
              </p>
              <button
                onClick={() => setPhase('questions')}
                className="bg-gold text-deep px-10 py-4 font-cinzel font-bold hover:bg-[#d4a830] transition-all w-full text-sm"
              >
                Begin Quiz →
              </button>
              <Link href="/academy" className="block mt-4 text-[rgba(240,232,212,0.45)] text-xs hover:text-gold transition-colors font-cinzel">
                ← Back to Academy
              </Link>
            </div>
          )}

          {/* QUESTIONS */}
          {phase === 'questions' && currentQ && (
            <div className="oracle-card rounded-sm p-8">
              {/* Progress */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-1 bg-[rgba(196,152,40,0.1)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[rgba(240,232,212,0.4)] text-xs font-cinzel flex-shrink-0">
                  {qIdx + 1}/{quiz.questions.length}
                </span>
              </div>

              <p className="font-cinzel text-cream text-base leading-relaxed mb-6">{currentQ.text}</p>

              <div className="space-y-3">
                {currentQ.options.map(opt => {
                  const isSelected = selected === opt.value;
                  let cls = 'w-full text-left p-4 border rounded-sm text-sm transition-all duration-200 ';
                  if (selected === null) {
                    cls += 'border-[rgba(196,152,40,0.2)] text-[rgba(240,232,212,0.8)] hover:border-gold hover:text-cream hover:bg-[rgba(196,152,40,0.04)] cursor-pointer';
                  } else if (isSelected) {
                    cls += 'border-gold text-cream bg-[rgba(196,152,40,0.08)] cursor-default';
                  } else {
                    cls += 'border-[rgba(196,152,40,0.08)] text-[rgba(240,232,212,0.35)] cursor-default';
                  }
                  return (
                    <button key={opt.value} className={cls} onClick={() => handleAnswer(opt.value)}>
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* EMAIL GATE */}
          {phase === 'email' && (
            <div className="oracle-card rounded-sm p-8 text-center">
              <div className="text-gold text-4xl mb-4">✦</div>
              <h2 className="font-cinzel text-cream text-xl mb-3">Your Result Is Ready</h2>
              <p className="text-[rgba(240,232,212,0.65)] text-sm mb-6 leading-relaxed">
                Enter your email to reveal your {quiz.resultType} profile —
                plus get your free OraDao chart with our full East × West reading.
              </p>
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-[rgba(196,152,40,0.04)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.4)] focus:outline-none focus:border-gold text-sm transition-colors"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-deep py-4 font-cinzel font-bold hover:bg-[#d4a830] transition-all disabled:opacity-50 text-sm"
                >
                  {submitting ? 'Calculating...' : 'Reveal My Result →'}
                </button>
              </form>
              <p className="text-[rgba(240,232,212,0.3)] text-xs mt-4">No spam. Unsubscribe anytime.</p>
            </div>
          )}

          {/* RESULT */}
          {phase === 'result' && result && (
            <div className="oracle-card rounded-sm p-8">
              <div className="text-center mb-6">
                <div className="font-noto-sc text-gold text-3xl mb-2">神諭之道</div>
                <div className="text-[rgba(240,232,212,0.5)] text-xs font-cinzel tracking-widest mb-4">YOUR {quiz.resultType.toUpperCase()} RESULT</div>
                <h2 className="font-cinzel text-cream text-2xl mb-1">{result.title}</h2>
                <div className="text-jade text-sm font-cinzel mb-5">{result.subtitle}</div>
              </div>

              <div className="border-l-2 border-gold pl-4 mb-6">
                <p className="text-[rgba(240,232,212,0.8)] text-sm leading-relaxed">{result.description}</p>
              </div>

              <div className="space-y-3">
                <Link
                  href="/reading/free"
                  className="block text-center bg-gold text-deep px-6 py-3 font-cinzel text-sm font-bold hover:bg-[#d4a830] transition-all"
                >
                  {result.cta}
                </Link>
                <Link
                  href={`/academy/${quiz.resultType === 'element' ? 'ba-zi-four-pillars' : quiz.resultType === 'saturn' ? 'saturn-return-maturity-gate' : quiz.resultType === 'nodal' ? 'north-node-karmic-mission' : 'da-yun-destiny-cycles'}`}
                  className="block text-center border border-[rgba(196,152,40,0.3)] text-gold px-6 py-3 font-cinzel text-sm hover:border-gold transition-all"
                >
                  Learn More in the Academy →
                </Link>
              </div>

              {/* Share prompt */}
              <div className="mt-6 pt-4 border-t border-[rgba(196,152,40,0.1)] text-center">
                <p className="text-[rgba(240,232,212,0.4)] text-xs mb-2">Share your result</p>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: result.title, text: result.subtitle, url: window.location.href }).catch(() => {});
                    } else {
                      navigator.clipboard.writeText(`My ${quiz.title} result: ${result.title} — ${result.subtitle}\n\nFind yours at oradao.com/academy/quiz/${type}`).catch(() => {});
                    }
                  }}
                  className="text-gold text-xs font-cinzel hover:underline"
                >
                  ↗ Share Result
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
