'use client';

import { useState } from 'react';
import { toast } from "sonner";

export default function ApiTesterPage() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState([{ key: '', value: '' }]);
  const [body, setBody] = useState('');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addHeader = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const removeHeader = (i: number) => {
    setHeaders(headers.filter((_, idx) => idx !== i));
  };

  const updateHeader = (i: number, field: 'key' | 'value', val: string) => {
    const updated = [...headers];
    updated[i][field] = val;
    setHeaders(updated);
  };

  const sendRequest = async () => {
    if (!url.trim()) {
      toast.error("URL is required");
      return;
    }

    setLoading(true);
    setError('');
    setResponse('');
    setStatus(null);

    try {
      const headerObj: Record<string, string> = {};
      headers.forEach((h) => {
        if (h.key.trim()) headerObj[h.key.trim()] = h.value;
      });

      const options: RequestInit = {
        method,
        headers: headerObj,
      };

      if (method !== 'GET' && method !== 'HEAD' && body.trim()) {
        options.body = body;
      }

      const start = performance.now();
      const res = await fetch(url, options);
      const elapsed = (performance.now() - start).toFixed(0);

      setStatus(res.status);

      const contentType = res.headers.get('content-type') || '';
      let text: string;
      if (contentType.includes('application/json')) {
        const json = await res.json();
        text = JSON.stringify(json, null, 2);
      } else {
        text = await res.text();
      }

      setResponse(`// Status: ${res.status} (${elapsed}ms)\n\n${text}`);
      toast.success(`Response ${res.status} (${elapsed}ms)`);
    } catch (e: unknown) {
      const msg = (e as Error).message;
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response);
    toast.success("Copied to clipboard");
  };

  const clearAll = () => {
    setUrl('');
    setHeaders([{ key: '', value: '' }]);
    setBody('');
    setResponse('');
    setStatus(null);
    setError('');
  };

  return (
    <div className="flex-1">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">API Request Tester</h1>
        <p className="text-xs text-gray-500 mt-0.5">Kirim request HTTP dan lihat responsenya</p>
      </div>

      <div className="flex gap-2 mb-3">
        {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={`px-3 py-1.5 border-2 border-black rounded-lg text-xs font-bold transition-all ${
              method === m
                ? 'bg-[#3b82f6] text-white'
                : 'bg-white text-gray-900'
            }`}
            style={{ boxShadow: '2px 2px 0px 0px #000000' }}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/endpoint"
          className="flex-1 px-3 py-2 bg-white border-2 border-black rounded-lg text-sm font-mono focus:outline-none"
          style={{ boxShadow: '2px 2px 0px 0px #000000' }}
        />
        <button
          onClick={sendRequest}
          disabled={loading}
          className="px-5 py-2 bg-[#51cf66] border-2 border-black rounded-lg text-xs font-bold text-gray-900 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all disabled:opacity-50"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          {loading ? 'SENDING...' : 'SEND'}
        </button>
      </div>

      <details className="mb-4" open>
        <summary className="text-[11px] font-bold text-gray-700 uppercase tracking-wide cursor-pointer mb-2">Headers</summary>
        <div className="space-y-2">
          {headers.map((h, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={h.key}
                onChange={(e) => updateHeader(i, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-3 py-1.5 bg-white border-2 border-black rounded-lg text-xs font-mono focus:outline-none"
                style={{ boxShadow: '2px 2px 0px 0px #000000' }}
              />
              <input
                type="text"
                value={h.value}
                onChange={(e) => updateHeader(i, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-3 py-1.5 bg-white border-2 border-black rounded-lg text-xs font-mono focus:outline-none"
                style={{ boxShadow: '2px 2px 0px 0px #000000' }}
              />
              <button
                onClick={() => removeHeader(i)}
                className="px-3 py-1.5 bg-white border-2 border-black rounded-lg text-xs font-bold text-red-600 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
                style={{ boxShadow: '2px 2px 0px 0px #000000' }}
              >
                X
              </button>
            </div>
          ))}
          <button
            onClick={addHeader}
            className="text-xs font-bold text-[#3b82f6] hover:underline"
          >
            + Add Header
          </button>
        </div>
      </details>

      {method !== 'GET' && method !== 'HEAD' && (
        <div className="mb-4">
          <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide mb-2 block">Request Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder='{"key": "value"}'
            className="w-full h-[120px] p-3 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 focus:outline-none"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          />
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Response</label>
          {response && (
            <button
              onClick={copyResponse}
              className="px-3 py-1.5 bg-[#ffd43b] border-2 border-black rounded-md text-[11px] font-bold text-gray-900 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
              style={{ boxShadow: '2px 2px 0px 0px #000000' }}
            >
              COPY
            </button>
          )}
        </div>
        <textarea
          value={response}
          readOnly
          placeholder="Response will appear here..."
          className="w-full h-[250px] p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 outline-none"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        />
      </div>

      {error && (
        <div className="mt-4 p-3 bg-[#ff6b6b] border-2 border-black rounded-lg" style={{ boxShadow: '3px 3px 0px 0px #000000' }}>
          <p className="text-sm font-mono font-bold text-white">{error}</p>
        </div>
      )}

      <div className="mt-4 flex gap-3">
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
