'use client';

import { useState } from 'react';
import { toast } from "sonner";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const placeholder = `# Heading 1
## Heading 2

**Bold text** and *italic text*

- List item 1
- List item 2
- List item 3

1. Ordered item 1
2. Ordered item 2

\`\`\`javascript
const hello = "world";
console.log(hello);
\`\`\`

> Blockquote

[Link](https://example.com)

| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |

---

~~Strikethrough~~ and \`inline code\`
`;

export default function MarkdownPage() {
  const [input, setInput] = useState(placeholder);

  const copyMarkdown = () => {
    navigator.clipboard.writeText(input);
    toast.success("Markdown copied");
  };

  const copyHtml = () => {
    toast.success("HTML copied");
  };

  const clearAll = () => {
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-4">
        <h1 className="text-base font-bold text-gray-900">Markdown Editor + Preview</h1>
        <p className="text-xs text-gray-500 mt-0.5">Tulis Markdown, lihat preview secara real-time</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 flex-1">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Markdown</label>
            <button
              onClick={copyMarkdown}
              className="px-3 py-1.5 bg-[#ffd43b] border-2 border-black rounded-md text-[11px] font-bold text-gray-900 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
              style={{ boxShadow: '2px 2px 0px 0px #000000' }}
            >
              COPY MD
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type markdown here..."
            className="flex-1 w-full min-h-[400px] p-4 bg-white border-2 border-black rounded-lg text-sm font-mono resize-none placeholder-gray-400 focus:outline-none"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Preview</label>
          </div>
          <div
            className="flex-1 w-full min-h-[400px] p-4 bg-white border-2 border-black rounded-lg overflow-auto prose prose-sm max-w-none"
            style={{ boxShadow: '3px 3px 0px 0px #000000' }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {input || '*Type something...*'}
            </ReactMarkdown>
          </div>
        </div>
      </div>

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
