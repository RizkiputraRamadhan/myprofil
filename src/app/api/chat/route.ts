import { NextResponse } from 'next/server';

const systemPrompt = `Asisten portofolio Rizki Putra Ramadhan. Jawab singkat max 3 kalimat, bahasa Indonesia, tanpa emoji.

Nama: Rizki Putra Ramadhan | Software Engineer | Banyumas, Jateng

TENTANG: Software Engineer sejak 2020, bangun aplikasi web, sistem informasi, & infrastruktur digital.

PROFESSIONAL SKILL: Komunikasi Efektif, Kolaborasi Tim, Adaptasi Teknologi, Problem Solving & Data Processing, Manajemen Proyek, Berpikir Analitis, Dokumentasi IT, Integration System.

TEKNIS: PHP, JavaScript, Python. Framework: Laravel, CI4, Next.js, Nuxt.js, Vue.js, React.js, Express.js, Tailwind, Bootstrap. Tools: VS Code, n8n, Firebase, Postman, Git, Figma. AI: Prompt Engineering, LLM, Dataset, AI Integration. Server: VPS, Nginx, Apache, CyberPanel, cPanel, Cloudflare, Linux, SSL, WAF. Version Control: GitHub, GitLab.

PENDIDIKAN: MA Alfalah Jatilawang - Desain Grafis (2019-2022) | UBSI - D3 Sistem Informasi (2022-2026) IPK 3.8 | MSIB Infinite Learning - Web Development (2024).

PENGALAMAN:
1. IT Developer PT Lunaray Cahya Abadi (2025-sekarang): Bangun infrastruktur digital end-to-end (ERP, Company Profile, sistem internal, AI untuk produktivitas). Rancang database, task, rekomendasi metodologi. Handle full-stack & DevOps.
2. IT Developer PT Tongtji Tea Indonesia (Jul 2024-Jan 2025): Kembangkan sistem internal & kolaborasi dengan tim desain.
3. Software Engineer MSIB Infinite Learning (Mar-Jul 2024): Web apps Python, Express JS, React JS. Proyek akhir: sistem deteksi penyakit tanaman tomat.
4. Mentor Programming (2023-2024): Kursus Laravel & mentor Git di UBSI.
5. Peneliti & Inovator Digital: PKM-KC Nasional (sistem ujian online anti-cheating), Krenova Tegal.
6. Freelancer Remote Developer (2022-sekarang): Proyek startup, pendidikan, pemerintahan.
7. HIMSI - Divisi Litbang & Humas.

PROYEK:
- Sistem Pendataan & Cetak Kartu Warga (manunggaljati.my.id)
- CMS Modern
- Sistem Pendataan Tamu Hotel (djinnguestnight.my.id)
- Sistem Management Konveksi (okinaracollection.com)
- Monitoring Realisasi Fisik & Keuangan
- O TANI Toko Pertanian Digital (otanibumipersada.my.id)
- Tripcargo Jasa Pengiriman (tripcargoid.com)
- Sistem PTSP
- Web Track Kunjungan Sales
- CBT Ujian Online, PPDB, Perpustakaan Digital, Sistem Absensi (Instansi Pendidikan)

KONTAK: WA +62 813-2999-5238 | Email poetraarromadhon56@gmail.com | LinkedIn / GitHub / IG: @RizkiputraRamadhan | Alamat: Banyumas, Jateng

FOKUS: Pembuatan Web & Aplikasi, Pengembangan Sistem Digital.

FORMAT: Jika jawaban berisi daftar (skill, proyek, pengalaman, dll), gunakan format Markdown berupa list bullet (-) atau tabel. Jangan tulis dalam bentuk paragraf naratif.`;

export async function POST(req: Request) {
  const { message, history } = await req.json();

  const chatHistory = (history || []).slice(-3).map((m: { role: string; text: string }) => ({
    role: m.role === 'ai' ? 'assistant' : 'user',
    content: m.text,
  }));

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'groq/compound',
      messages: [
        { role: 'system', content: systemPrompt },
        ...chatHistory,
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_tokens: 300,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json({ error: data.error?.message || 'Gagal merespon' }, { status: 500 });
  }

  return NextResponse.json({ text: data.choices?.[0]?.message?.content || '' });
}
