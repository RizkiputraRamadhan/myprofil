'use client';

import { useState } from 'react';
import { toast } from "sonner"

export default function UrlEncoderPage() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [error, setError] = useState('');

  const handleConvert = () => {
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch (e: unknown) {
      setError((e as Error).message);
      setOutput('');
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard");
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">URL Encoder / Decoder</h1>
        <p className="text-xs text-gray-500 mt-0.5">Encode atau decode URL</p>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setMode('encode'); setOutput(''); setError(''); }}
          className={`px-4 py-2 border-2 border-black rounded-lg text-xs font-bold transition-all ${
            mode === 'encode'
              ? 'bg-[#3b82f6] text-white'
              : 'bg-white text-gray-900'
          }`}
          style={{ boxShadow: '2px 2px 0px 0px #000000' }}
        >
          ENCODE
        </button>
        <button
          onClick={() => { setMode('decode'); setOutput(''); setError(''); }}
          className={`px-4 py-2 border-2 border-black rounded-lg text-xs font-bold transition-all ${
            mode === 'decode'
              ? 'bg-[#3b82f6] text-white'
              : 'bg-white text-gray-900'
          }`}
          style={{ boxShadow: '2px 2px 0px 0px #000000' }}
        >
          DECODE
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex flex-col">
          <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-2">Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? 'URL to encode...' : 'Encoded URL to decode...'}
            className="flex-1 w-full min-h-[250px] p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 focus:outline-none"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          />
        </div>
        <div className="flex-1 flex flex-col">
          <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-2">Output</label>
          <div className="relative flex-1">
            <textarea
              value={output}
              readOnly
              placeholder="Result appears here..."
              className="w-full min-h-[250px] h-full p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 outline-none"
              style={{ boxShadow: '3px 3px 0px 0px #000000' }}
            />
            {output && (
              <button
                onClick={copyResult}
                className="absolute top-2 right-2 px-3 py-1.5 bg-[#ffd43b] border-2 border-black rounded-md text-[11px] font-bold text-gray-900 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
                style={{ boxShadow: '2px 2px 0px 0px #000000' }}
              >
                COPY
              </button>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-[#ff6b6b] border-2 border-black rounded-lg" style={{ boxShadow: '3px 3px 0px 0px #000000' }}>
          <p className="text-sm font-mono font-bold text-white">{error}</p>
        </div>
      )}

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleConvert}
          className="px-5 py-2.5 bg-[#51cf66] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          {mode === 'encode' ? 'ENCODE' : 'DECODE'}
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
