'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SUGGESTED_QUESTIONS = [
  'What does my current Da Yun (大運) mean for my career?',
  'When is my next major wealth window?',
  'What is blocking my relationships right now?',
  'How should I use my power elements this month?',
  'What does the Oracle see for me in 2026?',
  'What is my North Node mission trying to tell me?',
];

export default function OracleChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [sessionStart] = useState(new Date());
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [currentResponse, setCurrentResponse] = useState('');
  const [sessionId] = useState(() => crypto.randomUUID());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setSessionSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentResponse]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const sendMessage = async (question: string) => {
    if (!question.trim() || streaming) return;

    const userMsg: Message = { role: 'user', content: question, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setStreaming(true);
    setCurrentResponse('');

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('oradao_token') : null;

      const res = await fetch('/api/destiny/oracle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          question,
          sessionId,
          messageHistory: messages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        const errorMsg: Message = {
          role: 'assistant',
          content: data.error ?? 'The Oracle is momentarily silent. Please try again.',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, errorMsg]);
        setStreaming(false);
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let fullResponse = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') break;
              try {
                const parsed = JSON.parse(data);
                if (parsed.text) {
                  fullResponse += parsed.text;
                  setCurrentResponse(fullResponse);
                }
              } catch { }
            }
          }
        }
      }

      const assistantMsg: Message = { role: 'assistant', content: fullResponse, timestamp: new Date() };
      setMessages(prev => [...prev, assistantMsg]);
      setCurrentResponse('');
    } catch {
      const errorMsg: Message = {
        role: 'assistant',
        content: 'The Oracle channels are disrupted. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="min-h-screen bg-deep text-cream flex flex-col">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(196,152,40,0.15)] bg-[rgba(7,7,12,0.97)] backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-noto-sc text-gold text-lg">神諭之道</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="oracle-card rounded-sm px-3 py-1 text-sm flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-jade animate-pulse" />
              <span className="text-jade text-xs font-cinzel">Oracle Active</span>
              <span className="text-[rgba(240,232,212,0.65)] text-xs ml-2">{formatTime(sessionSeconds)}</span>
            </div>
            <Link href="/dashboard" className="text-[rgba(240,232,212,0.72)] hover:text-gold text-sm transition-colors">
              Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Da Yun Context Banner */}
      <div className="fixed top-14 left-0 right-0 z-40 bg-[rgba(61,139,111,0.05)] border-b border-[rgba(61,139,111,0.15)] backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-2 flex items-center gap-4 text-xs overflow-x-auto">
          <span className="text-jade font-cinzel whitespace-nowrap">YOUR CONTEXT:</span>
          <span className="text-[rgba(240,232,212,0.6)] whitespace-nowrap">Current Da Yun — awaiting your chart</span>
          <span className="text-[rgba(196,152,40,0.3)]">|</span>
          <span className="text-[rgba(240,232,212,0.65)] whitespace-nowrap">Oracle Chat — subscription required for full access</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto pt-28 pb-48 px-4">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 && !streaming && (
            <div className="text-center py-16">
              <div className="font-noto-sc text-gold text-5xl mb-6 animate-float">神諭</div>
              <h2 className="font-cinzel text-cream text-xl mb-4">The Oracle Awaits Your Question</h2>
              <p className="text-[rgba(240,232,212,0.72)] text-sm mb-12 max-w-md mx-auto leading-relaxed">
                The Oracle holds your complete destiny chart in awareness. Ask anything about timing, wealth, love, career, or your deeper purpose.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="oracle-card rounded-sm p-4 text-left text-[rgba(240,232,212,0.7)] text-sm hover:text-cream hover:border-[rgba(196,152,40,0.4)] transition-all leading-relaxed"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <p className="text-[rgba(240,232,212,0.72)] text-xs mt-8">
                For entertainment and personal reflection purposes only
              </p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`mb-8 ${msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[rgba(196,152,40,0.1)] border border-[rgba(196,152,40,0.3)] flex items-center justify-center mr-3 mt-1 shrink-0">
                  <span className="font-noto-sc text-gold text-xs">神</span>
                </div>
              )}
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'max-w-[70%]' : ''}`}>
                <div
                  className={`rounded-sm p-5 ${
                    msg.role === 'user'
                      ? 'bg-[rgba(196,152,40,0.08)] border border-[rgba(196,152,40,0.2)] text-cream'
                      : 'oracle-card text-[rgba(240,232,212,0.9)]'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
                <div className={`text-[rgba(240,232,212,0.55)] text-xs mt-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {streaming && (
            <div className="mb-8 flex justify-start">
              <div className="w-8 h-8 rounded-full bg-[rgba(196,152,40,0.1)] border border-[rgba(196,152,40,0.3)] flex items-center justify-center mr-3 mt-1 shrink-0">
                <span className="font-noto-sc text-gold text-xs">神</span>
              </div>
              <div className="oracle-card rounded-sm p-5 max-w-[80%]">
                {currentResponse ? (
                  <p className="text-sm text-[rgba(240,232,212,0.9)] leading-relaxed whitespace-pre-wrap">
                    {currentResponse}
                    <span className="inline-block w-1 h-4 bg-gold ml-1 animate-pulse" />
                  </p>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                    <span className="text-[rgba(240,232,212,0.65)] text-xs italic">The Oracle contemplates...</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-[rgba(196,152,40,0.15)] bg-[rgba(7,7,12,0.97)] backdrop-blur-sm px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask the Oracle anything... (Enter to send)"
              rows={1}
              className="flex-1 bg-[rgba(196,152,40,0.05)] border border-[rgba(196,152,40,0.2)] rounded-sm px-4 py-3 text-cream placeholder-[rgba(240,232,212,0.55)] focus:outline-none focus:border-gold transition-colors resize-none text-sm leading-relaxed"
              style={{ maxHeight: '120px', overflowY: 'auto' }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || streaming}
              className={`h-12 w-12 rounded-sm flex items-center justify-center transition-all ${
                input.trim() && !streaming
                  ? 'bg-gold text-deep hover:bg-[#d4a830]'
                  : 'bg-[rgba(196,152,40,0.1)] text-[rgba(196,152,40,0.3)] cursor-not-allowed'
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[rgba(240,232,212,0.45)] text-xs mt-2">
            For entertainment and personal reflection purposes only · Subscription required
          </p>
        </div>
      </div>
    </div>
  );
}
