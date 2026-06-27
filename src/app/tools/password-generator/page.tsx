'use client';

import { useState, useCallback } from 'react';
import { toast } from "sonner";

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState('');

  const generate = useCallback(() => {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const num = '0123456789';
    const sym = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = '';
    if (uppercase) chars += upper;
    if (lowercase) chars += lower;
    if (numbers) chars += num;
    if (symbols) chars += sym;

    if (!chars) {
      toast.error("Pilih setidaknya satu karakter type");
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
  }, [length, uppercase, lowercase, numbers, symbols]);

  const copyPassword = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    toast.success("Password copied to clipboard");
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">Password Generator</h1>
        <p className="text-xs text-gray-500 mt-0.5">Buat password acak yang kuat</p>
      </div>

      <div
        className="p-4 bg-white border-2 border-black rounded-lg mb-4 font-mono text-lg tracking-wider text-center break-all select-all"
        style={{ boxShadow: '3px 3px 0px 0px #000000', minHeight: '56px' }}
      >
        {password || <span className="text-gray-400 text-sm font-sans">Klik Generate untuk membuat password</span>}
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide block mb-2">Panjang: {length}</label>
          <input
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[#3b82f6]"
          />
          <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
            <span>4</span><span>64</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Toggle label="Uppercase A-Z" checked={uppercase} onChange={setUppercase} />
          <Toggle label="Lowercase a-z" checked={lowercase} onChange={setLowercase} />
          <Toggle label="Numbers 0-9" checked={numbers} onChange={setNumbers} />
          <Toggle label="Symbols !@#$" checked={symbols} onChange={setSymbols} />
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={generate}
          className="px-6 py-2.5 bg-[#3b82f6] text-white border-2 border-black rounded-lg text-xs font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          GENERATE
        </button>
        <button
          onClick={copyPassword}
          disabled={!password}
          className="px-5 py-2.5 bg-[#ffd43b] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all disabled:opacity-50"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          COPY
        </button>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-2 px-3 py-2.5 border-2 border-black rounded-lg text-xs font-bold transition-all ${
        checked ? 'bg-[#3b82f6] text-white' : 'bg-white text-gray-900'
      }`}
      style={{ boxShadow: '2px 2px 0px 0px #000000' }}
    >
      <div
        className={`size-4 border-2 border-black rounded-sm flex items-center justify-center transition-all ${
          checked ? 'bg-white' : 'bg-white'
        }`}
      >
        {checked && <div className="size-2 bg-[#3b82f6]" />}
      </div>
      <span>{label}</span>
    </button>
  );
}
