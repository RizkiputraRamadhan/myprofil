'use client';

import { useState } from 'react';
import { toast } from "sonner";

const lipsum = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;

const words = lipsum.replace(/\./g, '').split(/\s+/);

function getLoremParagraphs(count: number): string {
  const paragraphs: string[] = [];
  for (let p = 0; p < count; p++) {
    const sentenceCount = 4 + Math.floor(Math.random() * 4);
    const sentences: string[] = [];
    for (let s = 0; s < sentenceCount; s++) {
      const wordCount = 6 + Math.floor(Math.random() * 8);
      const senWords: string[] = [];
      for (let w = 0; w < wordCount; w++) {
        senWords.push(words[Math.floor(Math.random() * words.length)]);
      }
      senWords[0] = senWords[0].charAt(0).toUpperCase() + senWords[0].slice(1);
      sentences.push(senWords.join(' ') + '.');
    }
    paragraphs.push(sentences.join(' '));
  }
  return paragraphs.join('\n\n');
}

function getLoremWords(count: number): string {
  const selected: string[] = [];
  for (let i = 0; i < count; i++) {
    selected.push(words[Math.floor(Math.random() * words.length)]);
  }
  const result = selected.join(' ');
  return result.charAt(0).toUpperCase() + result.slice(1) + '.';
}

function getLoremSentences(count: number): string {
  const sentences: string[] = [];
  for (let s = 0; s < count; s++) {
    const wordCount = 6 + Math.floor(Math.random() * 8);
    const senWords: string[] = [];
    for (let w = 0; w < wordCount; w++) {
      senWords.push(words[Math.floor(Math.random() * words.length)]);
    }
    senWords[0] = senWords[0].charAt(0).toUpperCase() + senWords[0].slice(1);
    sentences.push(senWords.join(' ') + '.');
  }
  return sentences.join(' ');
}

export default function LoremIpsumPage() {
  const [mode, setMode] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState('');

  const generate = () => {
    let result = '';
    switch (mode) {
      case 'paragraphs': result = getLoremParagraphs(count); break;
      case 'sentences': result = getLoremSentences(count); break;
      case 'words': result = getLoremWords(count); break;
    }
    setOutput(result);
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">Lorem Ipsum Generator</h1>
        <p className="text-xs text-gray-500 mt-0.5">Generate dummy text untuk layout dan desain</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {(['paragraphs', 'sentences', 'words'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 border-2 border-black rounded-lg text-xs font-bold transition-all ${
              mode === m ? 'bg-[#3b82f6] text-white' : 'bg-white text-gray-900'
            }`}
            style={{ boxShadow: '2px 2px 0px 0px #000000' }}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Jumlah:</label>
        <input
          type="number"
          min={1}
          max={100}
          value={count}
          onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))}
          className="w-20 px-3 py-1.5 bg-white border-2 border-black rounded-lg text-sm font-bold text-center focus:outline-none"
          style={{ boxShadow: '2px 2px 0px 0px #000000' }}
        />
        <button
          onClick={generate}
          className="px-5 py-1.5 bg-[#3b82f6] text-white border-2 border-black rounded-lg text-xs font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          GENERATE
        </button>
      </div>

      <textarea
        value={output}
        readOnly
        placeholder="Klik Generate untuk menghasilkan teks..."
        className="w-full h-[350px] p-4 bg-white border-2 border-black rounded-lg text-sm leading-relaxed resize-none placeholder-gray-400 outline-none"
        style={{ boxShadow: '3px 3px 0px 0px #000000' }}
      />

      {output && (
        <button
          onClick={copy}
          className="mt-4 px-5 py-2.5 bg-[#ffd43b] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          COPY
        </button>
      )}
    </div>
  );
}
