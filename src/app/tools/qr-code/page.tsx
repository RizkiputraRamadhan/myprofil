'use client';

import { useState, useRef, useEffect } from 'react';
import { toast } from "sonner";
import QRCode from 'qrcode';

export default function QRCodePage() {
  const [text, setText] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!text.trim()) {
      setQrDataUrl('');
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const url = await QRCode.toDataURL(text.trim(), {
          width: 280,
          margin: 2,
          color: { dark: '#000000', light: '#ffffff' },
        });
        setQrDataUrl(url);
      } catch {
        setQrDataUrl('');
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [text]);

  const download = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = qrDataUrl;
    link.click();
    toast.success("QR Code downloaded");
  };

  const copyImage = async () => {
    if (!canvasRef.current) return;
    try {
      const blob = await new Promise<Blob | null>((resolve) => canvasRef.current?.toBlob(resolve));
      if (blob) await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      toast.success("QR Code image copied");
    } catch {
      toast.error("Gagal copy image");
    }
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">QR Code Generator</h1>
        <p className="text-xs text-gray-500 mt-0.5">Generate QR Code dari teks atau URL</p>
      </div>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Masukkan teks atau URL..."
        className="w-full px-4 py-2.5 bg-white border-2 border-black rounded-lg text-sm font-mono focus:outline-none mb-4"
        style={{ boxShadow: '3px 3px 0px 0px #000000' }}
      />

      <div
        className="flex items-center justify-center p-6 bg-white border-2 border-black rounded-lg mb-4"
        style={{ boxShadow: '3px 3px 0px 0px #000000', minHeight: '320px' }}
      >
        {qrDataUrl ? (
          <img src={qrDataUrl} alt="QR Code" className="max-w-full h-auto" />
        ) : (
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        )}
        {!qrDataUrl && text.trim() && (
          <p className="text-sm text-red-500 font-bold">Teks terlalu panjang atau tidak valid</p>
        )}
        {!text.trim() && (
          <p className="text-sm text-gray-400 font-bold">QR Code akan muncul di sini</p>
        )}
      </div>

      {qrDataUrl && (
        <div className="flex gap-3">
          <button
            onClick={download}
            className="px-5 py-2.5 bg-[#3b82f6] text-white border-2 border-black rounded-lg text-xs font-bold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          >
            DOWNLOAD PNG
          </button>
          <button
            onClick={copyImage}
            className="px-5 py-2.5 bg-[#ffd43b] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          >
            COPY IMAGE
          </button>
        </div>
      )}
    </div>
  );
}
