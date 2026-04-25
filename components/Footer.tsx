import { Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import { getSettings } from '@/app/actions/settingsActions';

export async function Footer() {
  const settings = await getSettings();

  return (
    <footer className="px-6 md:px-12 py-4 border-t border-[#E8E4DC] flex flex-col md:flex-row justify-between items-center bg-white gap-4">
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]">Atelier Ouvert</span>
        </div>
        <span className="text-[10px] text-[#6b6560] uppercase tracking-widest text-center">
          Conseillers disponibles: {settings?.whatsappNumber ? settings.whatsappNumber : '+212 522 00 00 00'}
        </span>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex items-center gap-4 text-[#6b6560]">
          {settings?.instagramUrl ? (
            <Link href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#B5873B] transition-colors" aria-label="Instagram">
              <Instagram size={16} />
            </Link>
          ) : (
            <Link href="https://www.instagram.com/papierpeint_panoramique_maroc" target="_blank" rel="noopener noreferrer" className="hover:text-[#B5873B] transition-colors" aria-label="Instagram">
              <Instagram size={16} />
            </Link>
          )}
          <Link href="https://web.facebook.com/LesMaitresDuPeint/" target="_blank" rel="noopener noreferrer" className="hover:text-[#B5873B] transition-colors" aria-label="Facebook">
            <Facebook size={16} />
          </Link>
        </div>
        <span className="text-[10px] text-[#6b6560] uppercase tracking-widest text-center">
          © {new Date().getFullYear()} {settings?.storeName || 'Les Maîtres du Peint'} — Casablanca, Morocco
        </span>
      </div>
    </footer>
  );
}
