'use client';

import { useState, useMemo } from 'react';
import { toast } from "sonner";

export default function WordCounterPage() {
  const [text, setText] = useState('');

  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.trim() ? text.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;
    const lines = text ? text.split('\n').length : 0;
    const paragraphs = text ? text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;
    const spaces = (text.match(/\s/g) || []).length;

    return { chars, charsNoSpace, words, sentences, lines, paragraphs, spaces };
  }, [text]);

  const copyText = () => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const clearAll = () => {
    setText('');
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">Word Counter</h1>
        <p className="text-xs text-gray-500 mt-0.5">Hitung kata, karakter, kalimat, dan lainnya</p>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full h-[300px] p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 focus:outline-none"
        style={{ boxShadow: '3px 3px 0px 0px #000000' }}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <StatBox label="Words" value={stats.words} />
        <StatBox label="Characters" value={stats.chars} />
        <StatBox label="Characters (no space)" value={stats.charsNoSpace} />
        <StatBox label="Sentences" value={stats.sentences} />
        <StatBox label="Lines" value={stats.lines} />
        <StatBox label="Paragraphs" value={stats.paragraphs} />
        <StatBox label="Spaces" value={stats.spaces} />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={copyText}
          className="px-5 py-2.5 bg-[#ffd43b] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          COPY
        </button>
        <button
          onClick={clearAll}
          className="px-5 py-2.5 bg-white border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          CLEAR
        </button>
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="p-4 bg-white border-2 border-black rounded-lg text-center" style={{ boxShadow: '3px 3px 0px 0px #000000' }}>
      <div className="text-2xl font-bold text-gray-900">{value.toLocaleString()}</div>
      <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wide mt-1">{label}</div>
    </div>
  );
}
