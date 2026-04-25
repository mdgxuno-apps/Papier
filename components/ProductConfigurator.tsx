"use client"
import { useCartStore } from '@/store/cartStore';
import { PriceCalculator } from './PriceCalculator';
import { useRouter } from 'next/navigation';

interface ProductConfiguratorProps {
  product: {
    id: string;
    name: string;
    images: string[];
    pricePerM2: number;
    minHauteur: number;
    maxHauteur: number;
    minLargeur: number;
    maxLargeur: number;
  }
}

export function ProductConfigurator({ product }: ProductConfiguratorProps) {
  const addItem = useCartStore((state) => state.addItem);
  const router = useRouter();

  const handleAddToCart = (hauteur: number, largeur: number, price: number) => {
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images[0] || '',
      pricePerM2: product.pricePerM2,
      hauteur,
      largeur,
      surface: Number((hauteur * largeur).toFixed(2)),
      unitPrice: price,
      quantity: 1
    });

    // Optionnel: rediriger vers le panier après l'ajout, 
    // ou ouvrir un toast/drawer. Ici on va juste au panier.
    router.push('/panier');
  };

  return (
    <PriceCalculator 
      pricePerM2={product.pricePerM2}
      minHauteur={product.minHauteur}
      maxHauteur={product.maxHauteur}
      minLargeur={product.minLargeur}
      maxLargeur={product.maxLargeur}
      onAddToCart={handleAddToCart}
    />
  );
}
