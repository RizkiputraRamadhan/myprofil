import HeaderTitle from '@/components/HeaderTitle';
import Image from 'next/image';

export default function About() {
  return (
    <section className="py-10 relative" id="content">
      <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
        <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
            <div className="w-full flex-col justify-center items-start gap-6 flex lg:order-first order-last">
              <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1">
                <div className="lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                  <Image
                    className="rounded-xl object-cover"
                    src="/assets/img/apotosa.jpg"
                    alt="Profile Image"
                    width={400}
                    height={500}
                  />
                </div>
                <Image
                  className="sm:ml-0 ml-auto rounded-xl object-cover"
                  src="/assets/img/photo.jpg"
                  alt="Profile Image"
                  width={400}
                  height={500}
                />
              </div>
              <div className="w-full flex justify-center">
                <Image
                  className="rounded-xl object-cover"
                  src="/assets/img/dbbrandcom.jpeg"
                  alt="dbbrandcom"
                  width={500}
                  height={400}
                />
              </div>
            </div>
          <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
            <div className="w-full flex-col justify-center items-start gap-8 flex">
              <div className="w-full flex-col justify-start lg:items-start gap-3 flex">
                <HeaderTitle data="Tentang Saya" />
                <p className="text-gray-500 text-base font-normal leading-relaxed lg:text-start">
                  Saya adalah seorang Software Engineer yang berkomitmen untuk
                  mewujudkan ide digital menjadi solusi nyata yang berdampak. Sejak
                  2020, saya telah menangani berbagai proyek pengembangan sistem —
                  mulai dari aplikasi web, sistem informasi, hingga infrastruktur
                  digital — dengan pendekatan yang terstruktur dan berorientasi pada
                  kebutuhan klien. Setiap sistem yang saya bangun dirancang untuk
                  meningkatkan efisiensi, kemudahan penggunaan, dan skalabilitas
                  jangka panjang.
                </p>
              </div>
              <div className="w-full lg:justify-start justify-center sm:gap-10 gap-5 inline-flex flex-col">
                <table className="table-fixed text-left w-full">
                  <tbody>
                    <tr className="align-top">
                      <td className="pr-4 py-1.5 flex items-center gap-2 w-1/3 min-w-[100px]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="16 18 22 12 16 6" />
                          <polyline points="8 6 2 12 8 18" />
                        </svg>
                        Keahlian
                      </td>
                      <td className="py-1.5 w-2/3">: Pembuatan Web & Aplikasi</td>
                    </tr>
                    <tr className="align-top">
                      <td className="pr-4 py-1.5 flex items-center gap-2 w-1/3 min-w-[100px]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        Domisili
                      </td>
                      <td className="py-1.5 w-2/3">: Jawa Tengah, Indonesia</td>
                    </tr>
                    <tr className="align-top">
                      <td className="pr-4 py-1.5 flex items-center gap-2 w-1/3 min-w-[100px]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <circle cx="12" cy="12" r="6" />
                          <circle cx="12" cy="12" r="2" />
                        </svg>
                        Fokus
                      </td>
                      <td className="py-1.5 w-2/3">: Pengembangan Sistem Digital</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
