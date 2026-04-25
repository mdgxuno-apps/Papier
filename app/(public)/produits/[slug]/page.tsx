import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ProductConfigurator } from '@/components/ProductConfigurator';
import { ProductDetails } from '@/components/ProductDetails';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true }
  });

  if (!product) {
    notFound();
  }

  return (
    <main className="flex-1 flex overflow-hidden lg:h-[calc(100vh-120px)] flex-col lg:flex-row">
      {/* Product Visual Side */}
      <div className="w-full lg:w-3/5 relative bg-[#F4F2EE] border-r border-[#E8E4DC] min-h-[500px] lg:h-full">
        <div className="absolute inset-0 p-6 md:p-12 flex flex-col">
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white">
            {product.images[0] && (
              <Image 
                src={product.images[0]} 
                alt={product.name} 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
            )}
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 bg-white/90 backdrop-blur px-4 md:px-6 py-3 md:py-4 rounded-lg max-w-[80%]">
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-[#B5873B] font-bold mb-1">
                {product.category?.name}
              </p>
              <h1 className="font-serif text-xl md:text-3xl text-[#1A1A1A]">{product.name}</h1>
            </div>
          </div>
          
          <div className="mt-6 md:mt-8 grid grid-cols-4 gap-2 md:gap-4 h-16 md:h-20">
            {product.images.map((img: string, i: number) => (
              <div key={i} className={`relative rounded-lg bg-white overflow-hidden ${i === 0 ? 'border-2 border-[#B5873B] shadow-sm' : 'border border-[#E8E4DC]'}`}>
                <Image src={img} alt={`Thumb ${i+1}`} fill className={`object-cover ${i === 0 ? 'opacity-100' : 'opacity-50'} transition-opacity hover:opacity-100 cursor-pointer`} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Configuration Side */}
      <div className="w-full lg:w-2/5 flex flex-col overflow-y-auto bg-white">
        <div className="p-6 md:p-10 flex-1">
           <ProductConfigurator product={product} />
           <ProductDetails product={product} />
        </div>
      </div>
    </main>
  );
}
