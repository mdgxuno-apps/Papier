import Link from 'next/link';
import { CartLink } from '@/components/CartLink';
import { getSettings } from '@/app/actions/settingsActions';

export async function Navbar() {
  const settings = await getSettings();

  return (
    <>
      {/* Announcement Bar */}
      {settings?.promoMessage && (
        <div className="bg-[#1A1A1A] text-[#E8C97A] text-[11px] py-1.5 text-center tracking-[0.2em] uppercase font-medium">
          {settings.promoMessage}
        </div>
      )}

      {/* Navigation */}
      <nav className="px-6 md:px-12 py-6 flex justify-between items-center border-b border-[#E8E4DC] bg-[#FAFAF8]">
        <div className="flex gap-4 md:gap-8 text-[10px] md:text-[12px] uppercase tracking-widest font-semibold">
          <Link href="/collections/tous" className="hover:text-[#B5873B] transition-colors hidden sm:block">Collections</Link>
          <Link href="/a-propos" className="hover:text-[#B5873B] transition-colors hidden sm:block">À Propos</Link>
        </div>
        
        <div className="text-center absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0">
          <Link href="/">
            <h1 className="font-serif italic text-2xl md:text-3xl tracking-tight leading-none text-[#1A1A1A]">{settings?.storeName || 'Les Maîtres du Peint'}</h1>
            <p className="text-[7px] md:text-[9px] uppercase tracking-[0.3em] mt-1 text-[#6b6560]">Papier Peint Panoramique</p>
          </Link>
        </div>

        <div className="flex gap-4 md:gap-8 text-[10px] md:text-[12px] uppercase tracking-widest font-semibold">
          <Link href="/contact" className="hover:text-[#B5873B] transition-colors hidden sm:block">Contact</Link>
          <CartLink />
        </div>
      </nav>
    </>
  );
}
