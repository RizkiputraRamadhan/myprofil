import Link from "next/link"

export default function ToolsPage() {
  return (
    <div className="flex-1">
      <h1 className="text-xl font-bold text-gray-900 mb-2">Tools</h1>
      <p className="text-sm text-gray-600 mb-6">Pilih alat bantu dari sidebar untuk memulai.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          href="/tools/json"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-indigo-600 mb-2 font-mono">{'{ }'}</div>
          <h3 className="font-bold text-gray-900">JSON Formatter & Validator</h3>
          <p className="text-sm text-gray-600 mt-1">Format, validasi, dan minify JSON.</p>
        </Link>
        <Link
          href="/tools/base64"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-green-600 mb-2 font-mono">B64</div>
          <h3 className="font-bold text-gray-900">Base64 Encoder / Decoder</h3>
          <p className="text-sm text-gray-600 mt-1">Encode dan decode Base64.</p>
        </Link>
        <Link
          href="/tools/url-encoder"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-blue-600 mb-2 font-mono">URL</div>
          <h3 className="font-bold text-gray-900">URL Encoder / Decoder</h3>
          <p className="text-sm text-gray-600 mt-1">Encode dan decode URL.</p>
        </Link>
        <Link
          href="/tools/api-tester"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-orange-600 mb-2 font-mono">API</div>
          <h3 className="font-bold text-gray-900">API Request Tester</h3>
          <p className="text-sm text-gray-600 mt-1">Kirim HTTP request dan lihat response.</p>
        </Link>
        <Link
          href="/tools/markdown"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-purple-600 mb-2 font-mono">MD</div>
          <h3 className="font-bold text-gray-900">Markdown Editor + Preview</h3>
          <p className="text-sm text-gray-600 mt-1">Tulis Markdown dan lihat preview real-time.</p>
        </Link>
        <Link
          href="/tools/word-counter"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-pink-600 mb-2 font-mono">W</div>
          <h3 className="font-bold text-gray-900">Word Counter</h3>
          <p className="text-sm text-gray-600 mt-1">Hitung kata, karakter, kalimat, dan lainnya.</p>
        </Link>
        <Link
          href="/tools/password-generator"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-red-600 mb-2 font-mono">PWD</div>
          <h3 className="font-bold text-gray-900">Password Generator</h3>
          <p className="text-sm text-gray-600 mt-1">Buat password acak yang kuat.</p>
        </Link>
        <Link
          href="/tools/lorem-ipsum"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-amber-600 mb-2 font-mono">LIP</div>
          <h3 className="font-bold text-gray-900">Lorem Ipsum Generator</h3>
          <p className="text-sm text-gray-600 mt-1">Generate dummy text untuk layout.</p>
        </Link>
        <Link
          href="/tools/qr-code"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-gray-900 mb-2 font-mono">QR</div>
          <h3 className="font-bold text-gray-900">QR Code Generator</h3>
          <p className="text-sm text-gray-600 mt-1">Generate QR Code dari teks atau URL.</p>
        </Link>
        <Link
          href="/tools/uuid"
          className="block p-5 bg-white border-2 border-black rounded-lg hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          style={{ boxShadow: '3px 3px 0px 0px #000000' }}
        >
          <div className="text-lg font-bold text-cyan-600 mb-2 font-mono">UUID</div>
          <h3 className="font-bold text-gray-900">UUID Generator</h3>
          <p className="text-sm text-gray-600 mt-1">Generate UUID v4 secara acak.</p>
        </Link>
      </div>
    </div>
  )
}
