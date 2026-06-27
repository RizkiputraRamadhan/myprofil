import Image from 'next/image';
import HeaderTitle from '@/components/HeaderTitle';

export default function Experience() {
  return (
    <section className="py-5 relative" id="content">
      <div className="w-full max-w-7xl md:px-2 lg:px-5 mx-auto">
        <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
          <Image
            src="/assets/gif/experience.gif"
            className="lg:w-100 w-100 m-auto lg:hidden"
            alt="Experience Illustration"
            width={400}
            height={300}
          />
          <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
            <div className="w-full flex-col justify-center items-start gap-8 flex">
              <div className="w-full flex-col justify-start lg:items-start gap-3 flex">
                <HeaderTitle data="Pengalaman" />
              </div>
              <div className="w-full lg:justify-start justify-center">
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/lunaray.png" alt="Logo Lunaray" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">IT Developer</h3>
                    <p className="text-gray-600 font-medium">PT Lunaray Cahya Abadi (2025 – Saat Ini)</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Merancang dan membangun infrastruktur digital perusahaan secara end-to-end, mencakup membuat sistem ERP, Company Profile, sistem internal kebutuhan perusahaan, serta solusi berbasis AI untuk mendukung produktivitas dan efisiensi kerja karyawan.</li>
                      <li>Merancang desain database, menyusun pembagian task, dan merekomendasikan metodologi pengembangan yang sesuai untuk setiap proyek tim.</li>
                      <li>Bertanggung jawab penuh atas manajemen teknis menyeluruh (Full-stack Development), administrasi server (DevOps/Deployment), serta menjaga stabilitas dan skalabilitas ekosistem IT perusahaan.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/tongtji.jpeg" alt="Logo Tong Tji" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">IT Developer</h3>
                    <p className="text-gray-600 font-medium">PT Tongtji Tea Indonesia (Juli 2024 – Januari 2025)</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Mengembangkan dan memelihara sistem internal perusahaan guna meningkatkan efisiensi, keandalan, dan efektivitas proses operasional.</li>
                      <li>Berkolaborasi dengan tim desain dan stakeholder dalam mengimplementasikan solusi digital yang memiliki antarmuka modern, fungsional, serta berorientasi pada pengalaman pengguna.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/infinit.png" alt="Logo Infinite" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">Software Engineer (MSIB)</h3>
                    <p className="text-gray-600 font-medium">Infinite Learning (Maret 2024 – Juli 2024)</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Berfokus pada pengembangan aplikasi web berbasis Python, Express JS, dan React JS.</li>
                      <li>Berhasil membangun sistem cerdas pendeteksi penyakit tanaman tomat sebagai proyek akhir program.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/mentor.jpeg" alt="Logo Mentor" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">Mentor Programming</h3>
                    <p className="text-gray-600 font-medium">Freelance & Akademik (2023 – 2024)</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Menyelenggarakan kursus online Laravel dan menjadi mentor Version Control System (Git) di Universitas Bina Sarana Informatika.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/pkm.jpeg" alt="Logo PKM" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">Peneliti & Inovator Digital</h3>
                    <p className="text-gray-600 font-medium">Lomba Tingkat Nasional & Kabupaten</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>PKM-KC Nasional: Merancang dan membangun sistem ujian online anti-cheating dari tahap konsep hingga implementasi teknis.</li>
                      <li>Krenova Tegal: Mengembangkan fitur tambahan pada sistem ujian online dan lolos seleksi inovasi tingkat Kabupaten.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/remote.jpeg" alt="Logo Remote" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">Freelancer Remote Developer</h3>
                    <p className="text-gray-600 font-medium">2022 – Saat Ini</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Berpengalaman menangani berbagai proyek pengembangan sistem informasi baik secara mandiri maupun kolaborasi tim untuk sektor startup, pendidikan, dan pemerintahan.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
                <div className="w-full rounded-xl flex items-start gap-4">
                  <Image src="/assets/img/himsi.jpg" alt="Logo HIMSI" className="w-10 rounded" width={60} height={60} />
                  <div className="flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900">Himpunan Mahasiswa (HIMSI)</h3>
                    <p className="text-gray-600 font-medium">Divisi Litbang & Humas</p>
                    <ul className="list-disc px-4 text-gray-600 mt-2">
                      <li>Aktif berkontribusi dalam penelitian, pengembangan bakat mahasiswa, serta menjembatani komunikasi organisasi sebagai Humas.</li>
                    </ul>
                  </div>
                </div>
                <div className="border border-dashed my-5 border-gray-300" />
              </div>
            </div>
          </div>
          <Image
            src="/assets/gif/experience.gif"
            className="lg:w-150 w-50 m-auto lg:block hidden"
            alt="Experience Illustration"
            width={500}
            height={400}
          />
        </div>
      </div>
    </section>
  );
}
