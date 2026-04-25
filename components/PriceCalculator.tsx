"use client"
import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"

interface PriceCalculatorProps {
  pricePerM2: number
  minHauteur: number
  maxHauteur: number
  minLargeur: number
  maxLargeur: number
  onDimensionsChange?: (h: number, l: number, price: number) => void
  onAddToCart?: (h: number, l: number, price: number) => void
}

export function PriceCalculator({
  pricePerM2, 
  minHauteur, 
  maxHauteur, 
  minLargeur, 
  maxLargeur, 
  onDimensionsChange,
  onAddToCart
}: PriceCalculatorProps) {
  const [hauteur, setHauteur] = useState(minHauteur + (maxHauteur - minHauteur) / 2)
  const [largeur, setLargeur] = useState(minLargeur + (maxLargeur - minLargeur) / 2)

  const surface = parseFloat((hauteur * largeur).toFixed(2))
  const price = parseFloat((surface * pricePerM2).toFixed(2))

  const handleChange = useCallback((h: number, l: number) => {
    const s = parseFloat((h * l).toFixed(2))
    const p = parseFloat((s * pricePerM2).toFixed(2))
    if (onDimensionsChange) onDimensionsChange(h, l, p)
  }, [pricePerM2, onDimensionsChange])

  useEffect(() => {
    // Initial call
    handleChange(hauteur, largeur)
  }, [])

  const hauteurPercentage = ((hauteur - minHauteur) / (maxHauteur - minHauteur)) * 100;
  const largeurPercentage = ((largeur - minLargeur) / (maxLargeur - minLargeur)) * 100;

  return (
    <div className="w-full flex flex-col justify-between">
      <div>
        <div className="mb-8">
          <h3 className="font-serif text-3xl mb-2 text-[#1A1A1A]">Calculateur de Devis</h3>
          <p className="text-sm text-[#6b6560] leading-relaxed">
            Configurez les dimensions de votre mur pour obtenir un prix instantané.
          </p>
        </div>

        <div className="space-y-8">
          {/* Dimension Control 1: Hauteur */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]">Hauteur (m)</span>
              <span className="font-serif text-2xl text-[#1A1A1A]">
                {hauteur.toFixed(2)} <span className="text-xs text-[#6b6560]">m</span>
              </span>
            </div>
            
            <div className="relative w-full h-4 sm:h-6 flex items-center">
              <input
                type="range"
                min={minHauteur}
                max={maxHauteur}
                step={0.01}
                value={hauteur}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)
                  setHauteur(v)
                  handleChange(v, largeur)
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="h-1 w-full bg-[#E8E4DC] rounded-full relative pointer-events-none">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#B5873B] rounded-full"
                  style={{ width: `${hauteurPercentage}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#B5873B] rounded-full shadow-md z-10"
                  style={{ left: `calc(${hauteurPercentage}% - 8px)` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between text-[10px] text-[#6b6560] font-medium">
              <span>MIN {minHauteur.toFixed(2)}m</span>
              <span>MAX {maxHauteur.toFixed(2)}m</span>
            </div>
          </div>

          {/* Dimension Control 2: Largeur */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#1A1A1A]">Largeur (m)</span>
              <span className="font-serif text-2xl text-[#1A1A1A]">
                {largeur.toFixed(2)} <span className="text-xs text-[#6b6560]">m</span>
              </span>
            </div>
            
            <div className="relative w-full h-4 sm:h-6 flex items-center">
              <input
                type="range"
                min={minLargeur}
                max={maxLargeur}
                step={0.01}
                value={largeur}
                onChange={(e) => {
                  const v = parseFloat(e.target.value)
                  setLargeur(v)
                  handleChange(hauteur, v)
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="h-1 w-full bg-[#E8E4DC] rounded-full relative pointer-events-none">
                <div 
                  className="absolute left-0 top-0 h-full bg-[#B5873B] rounded-full"
                  style={{ width: `${largeurPercentage}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#B5873B] rounded-full shadow-md z-10"
                  style={{ left: `calc(${largeurPercentage}% - 8px)` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between text-[10px] text-[#6b6560] font-medium">
              <span>MIN {minLargeur.toFixed(2)}m</span>
              <span>MAX {maxLargeur.toFixed(2)}m</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <div className="bg-white border-2 border-[#B5873B]/20 p-6 rounded-2xl shadow-inner relative overflow-hidden">
          {/* Subtle animated background hint */}
          <motion.div 
            className="absolute -right-12 -top-12 w-32 h-32 bg-[#E8C97A]/10 rounded-full blur-2xl"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <div className="flex justify-between items-center mb-4 relative z-10">
            <span className="text-xs text-[#6b6560] uppercase tracking-widest">Surface totale</span>
            <span className="font-bold text-lg text-[#1A1A1A]">{surface.toFixed(2)} m²</span>
          </div>
          <div className="h-px bg-[#E8E4DC] w-full mb-4 relative z-10"></div>
          
          <div className="flex justify-between items-end relative z-10">
            <div>
              <span className="text-xs text-[#6b6560] uppercase tracking-widest block">Prix Total</span>
              <AnimatePresence mode="popLayout">
                <motion.span 
                  key={price}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-4xl font-bold text-[#B5873B] inline-block"
                >
                  {price.toLocaleString('fr-MA', { minimumFractionDigits: 2 })}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="font-bold mb-1 text-[#1A1A1A]">MAD</span>
          </div>
          <p className="text-[10px] text-[#6b6560] mt-3 italic text-center relative z-10">* Installation incluse sur Casablanca</p>
        </div>

        <button 
          onClick={() => onAddToCart && onAddToCart(hauteur, largeur, price)}
          className="w-full py-5 bg-[#1A1A1A] text-[#E8C97A] rounded-xl font-bold uppercase tracking-[0.2em] text-[13px] hover:bg-[#B5873B] hover:text-white transition-all shadow-lg"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  )
}
