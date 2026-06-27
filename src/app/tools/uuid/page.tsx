'use client';

import { useState } from 'react';
import { toast } from "sonner";

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function UUIDPage() {
  const [uuid, setUuid] = useState('');
  const [count, setCount] = useState(1);
  const [bulk, setBulk] = useState('');

  const generateOne = () => {
    setUuid(generateUUID());
  };

  const generateBulk = () => {
    const arr: string[] = [];
    for (let i = 0; i < count; i++) {
      arr.push(generateUUID());
    }
    setBulk(arr.join('\n'));
  };

  const copy = (val: string) => {
    navigator.clipboard.writeText(val);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">UUID Generator</h1>
        <p className="text-xs text-gray-500 mt-0.5">Generate UUID v4 secara acak</p>
      </div>

      <div
        className="p-4 bg-white border-2 border-black rounded-lg mb-4 font-mono text-sm break-all select-all flex items-center justify-between gap-3"
        style={{ boxShadow: '3px 3px 0px 0px #000000', minHeight: '52px' }}
      >
        <span>{uuid || <span className="text-gray-400 text-xs font-sans">Klik Generate untuk membuat UUID</span>}</span>
        {uuid && (
          <button
            onClick={() => copy(uuid)}
            className="shrink-0 px-3 py-1.5 bg-[#ffd43b] border-2 border-black rounded-md text-[11px] font-bold text-gray-900 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
            style={{ boxShadow: '2px 2px 0px 0px #000000' }}
          >
            COPY
          </button>
        )}
      </div>

      <button
        onClick={generateOne}
        className="mb-6 px-5 py-2.5 bg-[#3b82f6] text-white border-2 border-black rounded-lg text-xs font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        style={{ boxShadow: '3px 3px 0px 0px #000000' }}
      >
        GENERATE
      </button>

      <div className="border-t-2 border-black pt-4">
        <h2 className="text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-3">Bulk Generate</h2>

        <div className="flex items-center gap-3 mb-3">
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
            onClick={generateBulk}
            className="px-4 py-1.5 bg-[#3b82f6] text-white border-2 border-black rounded-lg text-xs font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          >
            GENERATE
          </button>
        </div>

        <textarea
          value={bulk}
          readOnly
          placeholder="Bulk UUID akan muncul di sini..."
          className="w-full h-[200px] p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 outline-none"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        />

        {bulk && (
          <button
            onClick={() => copy(bulk)}
            className="mt-3 px-4 py-2 bg-[#ffd43b] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          >
            COPY ALL
          </button>
        )}
      </div>
    </div>
  );
}
