import Link from "next/link";
import Image from "next/image";
import { getSettings } from "@/app/actions/settingsActions";

export default async function HomePage() {
  const settings = await getSettings();

  const heroImage1 =
    settings?.heroImage1 || "https://picsum.photos/seed/oasis/1200/800";
  const heroImage2 =
    settings?.heroImage2 || "https://picsum.photos/seed/foret/300/300";
  const heroImage3 =
    settings?.heroImage3 || "https://picsum.photos/seed/sable/300/300";

  return (
    <main className="flex-1 flex overflow-hidden lg:h-[calc(100vh-120px)] flex-col lg:flex-row">
      {/* Product Visual Side - Taken from Design HTML */}
      <div className="w-full lg:w-3/5 relative bg-[#F4F2EE] border-r border-[#E8E4DC] lg:h-full h-[500px]">
        <div className="absolute inset-0 p-6 md:p-12 flex flex-col">
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white">
            <Image
              src={heroImage1}
              alt="Wallpaper Preview"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              priority
              unoptimized={heroImage1.startsWith("data:")}
            />
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/90 backdrop-blur px-4 md:px-6 py-3 md:py-4 rounded-lg max-w-[80%]">
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-[#B5873B] font-bold mb-1">
                Modèle en vedette
              </p>
              <h2 className="font-serif text-xl md:text-2xl text-[#1A1A1A]">
                Oasis de Marrakech
              </h2>
              <p className="text-xs md:text-sm text-[#6b6560] italic">
                Aquarelle sur papier intissé premium
              </p>
            </div>
          </div>

          <div className="mt-6 md:mt-8 grid grid-cols-4 gap-2 md:gap-4 h-16 md:h-20">
            <div className="relative rounded-lg bg-white border-2 border-[#B5873B] overflow-hidden shadow-sm">
              <Image
                src={heroImage1}
                alt="Thumb"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                unoptimized={heroImage1.startsWith("data:")}
              />
            </div>
            <div className="relative rounded-lg bg-white border border-[#E8E4DC] overflow-hidden">
              <Image
                src={heroImage2}
                alt="Thumb"
                fill
                className="object-cover opacity-50 transition-opacity hover:opacity-100 cursor-pointer"
                referrerPolicy="no-referrer"
                unoptimized={heroImage2.startsWith("data:")}
              />
            </div>
            <div className="relative rounded-lg bg-white border border-[#E8E4DC] overflow-hidden">
              <Image
                src={heroImage3}
                alt="Thumb"
                fill
                className="object-cover opacity-50 transition-opacity hover:opacity-100 cursor-pointer"
                referrerPolicy="no-referrer"
                unoptimized={heroImage3.startsWith("data:")}
              />
            </div>
            <Link
              href="/collections/tous"
              className="flex items-center justify-center border-2 border-dashed border-[#E8E4DC] rounded-lg text-[#B5873B] font-bold text-[10px] md:text-xs hover:bg-[#B5873B]/5 transition-colors text-center p-1"
            >
              VOIR PLUS
            </Link>
          </div>
        </div>
      </div>

      {/* Intro & Discovery Side */}
      <div className="w-full lg:w-2/5 p-6 md:p-10 flex flex-col justify-center">
        <div>
          <div className="mb-6 md:mb-8">
            <h3 className="font-serif text-3xl md:text-4xl mb-4 text-[#1A1A1A] leading-tight">
              L'art de décorer vos murs, sur mesure
            </h3>
            <p className="text-sm md:text-base text-[#6b6560] leading-relaxed mb-8">
              Transformez vos espaces avec nos papiers peints panoramiques.
              Chaque modèle est adapté à vos dimensions exactes pour un rendu
              parfait. Imprimé sur papier intissé premium au Maroc.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-[#E8E4DC] p-4 md:p-6 rounded-2xl shadow-sm">
                <h4 className="font-serif italic text-lg md:text-xl text-[#B5873B] mb-2">
                  Qualité Premium
                </h4>
                <p className="text-xs text-[#6b6560]">
                  Papier intissé épais, encres écologiques résistantes aux UV.
                </p>
              </div>
              <div className="bg-white border border-[#E8E4DC] p-4 md:p-6 rounded-2xl shadow-sm">
                <h4 className="font-serif italic text-lg md:text-xl text-[#B5873B] mb-2">
                  Pose Facile
                </h4>
                <p className="text-xs text-[#6b6560]">
                  Installation bord à bord. Colle sur le mur directement.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12 space-y-4">
          <Link
            href="/collections/tous"
            className="block w-full py-4 md:py-5 text-center bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-[0.2em] text-[11px] md:text-[13px] hover:bg-[#B5873B] hover:text-white transition-all shadow-lg"
          >
            Découvrir la collection
          </Link>
          <Link
            href="/contact"
            className="block text-center text-xs uppercase tracking-widest text-[#6b6560] hover:text-[#B5873B] font-bold py-2"
          >
            Nous contacter pour un devis personnalisé →
          </Link>
        </div>
      </div>
    </main>
  );
}
