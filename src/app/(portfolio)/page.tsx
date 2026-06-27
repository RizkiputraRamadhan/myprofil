'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import Link from 'next/link';

type Message = {
  role: 'user' | 'ai';
  text: string;
};

const suggestions = [
  'Skill & Tools',
  'Pengalaman',
  'Pendidikan',
  'Kontak',
  'Proyek',
  'Tentang',
];

const queryMap: Record<string, string> = {
  'Skill & Tools': 'Apa saja skill yang kamu kuasai?',
  Pengalaman: 'Ceritakan pengalaman kerja kamu',
  Pendidikan: 'Riwayat pendidikan kamu?',
  Kontak: 'Bagaimana cara menghubungimu?',
  Proyek: 'Apa saja proyek yang pernah dibuat?',
  Tentang: 'Perkenalkan dirimu',
};

const topicPages: { keywords: string[]; href: string; label: string }[] = [
  { keywords: ['skill', 'keahlian', 'kuasai', 'bisa', 'tool', 'teknologi', 'framework', 'bahasa'], href: '/skills', label: 'Lihat semua keahlian' },
  { keywords: ['pengalaman', 'kerja', 'bekerja', 'organisasi', 'pernah'], href: '/experience', label: 'Lihat riwayat pekerjaan' },
  { keywords: ['pendidikan', 'sekolah', 'kuliah', 'belajar', 'akademik', 'universitas'], href: '/education', label: 'Lihat riwayat pendidikan' },
  { keywords: ['kontak', 'hubungi', 'wa', 'email', 'telepon', 'sosial'], href: '/contact', label: 'Lihat kontak lengkap' },
  { keywords: ['proyek', 'project', 'aplikasi', 'buat', 'portofolio', 'sistem'], href: '/project', label: 'Lihat semua proyek' },
  { keywords: ['tentang', 'siapa', 'perkenalkan', 'profil'], href: '/about', label: 'Lihat profil lengkap' },
];

function detectTopic(text: string) {
  const lower = text.toLowerCase();
  for (const t of topicPages) {
    if (t.keywords.some((k) => lower.includes(k))) return t;
  }
  return null;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'Halo! Saya asisten portofolio Rizki Putra Ramadhan. Silakan tanya atau pilih topik di bawah.' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lastTopic, setLastTopic] = useState<{ href: string; label: string } | null>(null);
  const [showContact, setShowContact] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [input]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;
    const topic = detectTopic(text);
    setLastTopic(topic);
      const newMessages = [...messages, { role: 'user', text: text.trim() } as Message];
      setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: newMessages.slice(-5, -1) }),
      });
      const data = await res.json();
      const aiText = data.text || 'Maaf, terjadi kesalahan.';
      setMessages((prev) => [...prev, { role: 'ai', text: aiText }]);
      const lower = aiText.toLowerCase();
      setShowContact(
        lower.startsWith('maaf, saya tidak tahu') ||
        lower.startsWith('maaf, saya tidak memiliki') ||
        lower.includes('tidak tahu') && lower.includes('pertanyaan') ||
        lower.includes('tidak ada informasi')
      );
    } catch {
      setMessages((prev) => [...prev, { role: 'ai', text: 'Maaf, terjadi kesalahan jaringan.' }]);
      setShowContact(false);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  return (
    <div className="bg-white shadow border border-gray-100 rounded flex flex-col h-[600px] max-h-[80vh]">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-200">
        <img src="/assets/img/apotosa.jpg" alt="Profile" className="w-8 h-8 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold text-gray-900">Portofolio Assistant</p>
          <p className="text-xs text-gray-400">Rizki Putra Ramadhan</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i}>
            <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[78%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-sm'
                    : 'bg-gray-50 text-gray-800 rounded-bl-sm border border-gray-100 prose prose-sm max-w-none'
                }`}
              >
                {msg.role === 'ai' ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
            {msg.role === 'ai' && i === messages.length - 1 && !isTyping && (
              <div className="flex flex-col items-start mt-1.5 gap-1.5">
                {lastTopic && (
                  <Link
                    href={lastTopic.href}
                    className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium px-1 py-0.5 transition-colors"
                  >
                    {lastTopic.label}
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                )}
                {showContact && (
                  <a
                    href="https://wa.me/6281329995238"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-emerald-700 bg-emerald-50/80 border border-emerald-200/60 backdrop-blur-md hover:bg-emerald-100/80 transition-all shadow-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Hubungi via WhatsApp
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-50 border border-gray-100 rounded-xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && !isTyping && (
        <div className="px-5 pb-3">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSend(queryMap[s])}
                className="text-xs bg-white hover:bg-gray-50 text-gray-600 border border-gray-200 hover:border-gray-300 rounded-lg px-3 py-1.5 transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-gray-100 px-3 py-3">
        <div className="flex items-end gap-2 bg-gray-50 rounded-xl border border-gray-200 px-3 py-2 focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-100 transition-all">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik pesan..."
            disabled={isTyping}
            rows={1}
            className="flex-1 bg-transparent text-sm outline-none resize-none py-1.5 max-h-[120px] disabled:opacity-50 placeholder:text-gray-400"
          />
          <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors shrink-0" title="Rekam suara">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0" /><line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </button>
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isTyping}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white rounded-lg p-1.5 transition-colors shrink-0"
            title="Kirim"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" /><path d="m22 2-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
