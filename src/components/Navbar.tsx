'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Tentang Saya' },
  { href: '/education', label: 'Pendidikan' },
  { href: '/experience', label: 'Pengalaman' },
  { href: '/skills', label: 'Keahlian' },
  { href: '/project', label: 'Project' },
  { href: '/contact', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-white bg-opacity-90 sticky top-0 px-5 shadow border border-gray-100 rounded-full backdrop-blur-lg backdrop-saturate-150 z-[9999] w-full max-w-7xl mx-auto">
      <nav className="flex overflow-x-auto whitespace-nowrap scrollbar-hide lg:py-4 py-2 relative z-10">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center px-4 py-2 cursor-pointer hover:text-blue-600 focus:outline-none relative ${
                isActive ? 'text-blue-600 font-bold' : 'text-gray-800 font-semibold'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
