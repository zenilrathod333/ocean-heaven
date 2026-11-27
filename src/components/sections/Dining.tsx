import { useState } from 'react';
import { Plus, Utensils, ChevronLeft, ChevronRight, BookOpen, LayoutGrid, Sparkles } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';
import { useApp } from '@/context/AppContext';
import { playClick, playScore } from '@/lib/sound';
import { restaurants, menuCategories, type MenuItem } from '@/lib/data';

export default function Dining() {
  const { addToCart } = useApp();
  const [activeRestaurant, setActiveRestaurant] = useState(restaurants[0].id);
  const [viewMode, setViewMode] = useState<'3d-book' | 'grid'>('3d-book');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  const restaurant = restaurants.find((r) => r.id === activeRestaurant)!;

  // Filter items based on selected category (or all items)
  const displayedItems: MenuItem[] =
    selectedCategory === 'All'
      ? restaurant.menu
      : restaurant.menu.filter((item) => item.category === selectedCategory);

  // Group menu into 2-page spreads for the 3D Plate Book (4 items per spread: 2 on left page, 2 on right page)
  const itemsPerSpread = 4;
  const totalPages = Math.max(1, Math.ceil(displayedItems.length / itemsPerSpread));

  const handleNextPage = () => {
    if (currentPage < totalPages - 1 && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection('next');
      playScore();
      setTimeout(() => {
        setCurrentPage((p) => p + 1);
        setIsFlipping(false);
      }, 350);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection('prev');
      playScore();
      setTimeout(() => {
        setCurrentPage((p) => p - 1);
        setIsFlipping(false);
      }, 350);
    }
  };

  // Slice items for current spread
  const currentSpreadItems = displayedItems.slice(
    currentPage * itemsPerSpread,
    (currentPage + 1) * itemsPerSpread
  );
  const leftPageItems = currentSpreadItems.slice(0, 2);
  const rightPageItems = currentSpreadItems.slice(2, 4);

  const availableCategories = ['All', ...menuCategories.filter((c) =>
    restaurant.menu.some((m) => m.category === c)
  )];

  return (
    <SectionWrapper id="dining" className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background Ambience with Navy Blue & Gold Tint */}
      <div className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="text-center mb-8 md:mb-10" data-reveal>
        <p className="text-xs tracking-[0.4em] text-gold-300 mb-3 font-semibold uppercase">MICHELIN-INSPIRED GASTRONOMY</p>
        <h2 className="fluid-title font-display font-light text-ivory-50 text-shadow-gold">
          Fine Dining &amp; Lounges
        </h2>
        <div className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      {/* Seasonal Festival Gourmet Offer */}
      <div className="max-w-4xl mx-auto mb-10 glass-gold rounded-2xl p-4 border border-gold-400/50 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg" data-reveal>
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-9 h-9 rounded-xl glass flex items-center justify-center flex-shrink-0 text-gold-300 text-lg">
            🍷
          </div>
          <div>
            <p className="text-xs font-bold text-gold-200 uppercase tracking-wide">
              ✨ FESTIVAL GOURMET DEGUSTATION PRIVILEGE
            </p>
            <p className="text-[11px] text-ivory-200/80">
              Complimentary 2012 Dom Pérignon Vintage Champagne pairing with any 7-course chef tasting reservation.
            </p>
          </div>
        </div>
        <span className="text-[10px] glass px-3.5 py-1.5 rounded-full text-gold-300 font-bold uppercase tracking-wider whitespace-nowrap border border-gold-400/40">
          PROMO: FESTIVE-VINTAGE
        </span>
      </div>

      {/* Restaurant Selector Tabs */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {restaurants.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                setActiveRestaurant(r.id);
                setCurrentPage(0);
                setSelectedCategory('All');
                playClick();
              }}
              className={`glass rounded-2xl p-4 text-left transition-all duration-300 border ${
                activeRestaurant === r.id
                  ? 'glass-gold border-gold-400 shadow-[0_0_25px_rgba(220,178,74,0.3)] scale-[1.02] bg-ocean-950/80'
                  : 'border-white/10 hover:border-gold-400/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <Utensils className={`h-4 w-4 ${activeRestaurant === r.id ? 'text-gold-300' : 'text-ivory-200/50'}`} />
                <h3 className={`text-xs sm:text-sm font-bold tracking-wider ${activeRestaurant === r.id ? 'text-gold-200 font-display' : 'text-ivory-100'}`}>
                  {r.name}
                </h3>
              </div>
              <p className="text-[10px] text-ivory-200/50 line-clamp-1">{r.tagline}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills & All Items Option Selector */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center md:justify-start">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(0);
                playClick();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 ${
                selectedCategory === cat
                  ? 'btn-gold shadow-md scale-105'
                  : 'glass text-ivory-200/60 hover:text-gold-300 hover:border-gold-400/40'
              }`}
            >
              {cat === 'All' ? '✨ All Items' : cat}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className="inline-flex glass rounded-xl p-1 border border-gold-400/30">
          <button
            onClick={() => { setViewMode('3d-book'); playClick(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === '3d-book' ? 'btn-gold shadow-md' : 'text-ivory-200/60 hover:text-ivory-50'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            3D Table &amp; Plate View
          </button>
          <button
            onClick={() => { setViewMode('grid'); playClick(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'grid' ? 'btn-gold shadow-md' : 'text-ivory-200/60 hover:text-ivory-50'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid View
          </button>
        </div>
      </div>

      {/* ===================== 3D TABLETOP & CHARGER PLATE MENU BOOK VIEW ===================== */}
      {viewMode === '3d-book' && (
        <div className="max-w-6xl mx-auto mb-16 select-none" data-reveal>
          {/* 3D Dining Table Surface with Linen Texture & Candle Aura */}
          <div className="relative rounded-[50px] p-4 sm:p-10 md:p-12 border-2 border-gold-500/30 shadow-[0_30px_100px_rgba(0,0,0,0.95)] bg-gradient-to-b from-[#091e36] via-[#051424] to-[#020a13] overflow-hidden">
            {/* Table Candle Atmosphere Light Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-44 bg-gradient-to-b from-gold-400/15 via-gold-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Table Info Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gold-500/20 text-xs">
              <div className="flex items-center gap-2 text-gold-300">
                <Sparkles className="h-4 w-4" />
                <span className="tracking-widest uppercase font-bold text-[10px]">PRIVATE OCEAN TABLE SEAT #07 • {restaurant.name}</span>
              </div>
              <div className="text-[11px] text-ivory-200/70 font-medium">
                Category: <span className="text-gold-300 font-bold">{selectedCategory === 'All' ? 'All Menu Dishes' : selectedCategory}</span> ({displayedItems.length} Dishes)
              </div>
            </div>

            {/* ===== LUXURY PORCELAIN & 24K GOLD CHARGER PLATE ===== */}
            <div className="relative mx-auto my-6 sm:my-8 p-3 sm:p-6 md:p-8 rounded-[45px] border-4 border-gold-400/60 shadow-[0_20px_70px_rgba(0,0,0,0.9),inset_0_0_60px_rgba(220,178,74,0.12)] bg-gradient-to-br from-[#0a233d] via-[#06192c] to-[#030d17]">
              {/* Plate Gold Filigree Rim Line */}
              <div className="absolute inset-2.5 sm:inset-4 rounded-[40px] border border-gold-400/30 pointer-events-none" />

              {/* ===== 3D MENU BOOK INSIDE PLATE ===== */}
              <div
                className="relative w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-gold-500/50 bg-[#081524] flex flex-col md:flex-row transition-all duration-300"
                style={{
                  boxShadow: '0 25px 60px rgba(0,0,0,0.9), inset 0 0 40px rgba(0,0,0,0.6)',
                }}
              >
                {/* Book Spine Center Divider */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 z-20 pointer-events-none bg-gradient-to-r from-black/50 via-gold-500/25 to-black/50 border-l border-r border-gold-400/40 shadow-inner" />

                {/* ===== LEFT PAGE ===== */}
                <div className="flex-1 p-5 sm:p-7 md:p-8 bg-gradient-to-br from-[#0a1c30] via-[#0c223a] to-[#071727] border-b md:border-b-0 md:border-r border-gold-400/20 flex flex-col justify-between relative min-h-[390px]">
                  {/* Gold Corner Dog-Ear Previous Button */}
                  {currentPage > 0 && (
                    <button
                      onClick={handlePrevPage}
                      className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-gold-400 to-amber-600 rounded-br-2xl flex items-center justify-center text-ocean-950 hover:scale-110 active:scale-95 transition-transform shadow-xl z-30 cursor-pointer"
                      title="Turn to Previous Page"
                    >
                      <ChevronLeft className="h-5 w-5 font-bold" />
                    </button>
                  )}

                  <div>
                    <div className="text-center mb-5 pb-3 border-b border-gold-400/20">
                      <span className="text-[9px] tracking-[0.35em] text-gold-300 font-bold uppercase">
                        {restaurant.name}
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl text-ivory-50 font-light mt-0.5">
                        Selected Specialties
                      </h4>
                    </div>

                    {/* Left Dishes */}
                    <div className="space-y-3.5">
                      {leftPageItems.length > 0 ? (
                        leftPageItems.map((item) => (
                          <div key={item.id} className="glass rounded-2xl p-3 sm:p-3.5 border border-gold-400/20 flex gap-3.5 items-center group hover:border-gold-400/50 transition-all bg-ocean-950/40">
                            <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <h5 className="font-display text-sm sm:text-base text-ivory-50 font-medium truncate">{item.name}</h5>
                                <span className="text-xs sm:text-sm font-bold text-gold-300 font-display">₹{item.price.toLocaleString('en-IN')}</span>
                              </div>
                              <p className="text-[11px] text-ivory-200/50 line-clamp-2 mt-0.5">{item.description}</p>
                              <button
                                onClick={() => {
                                  addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category }, restaurant.name);
                                }}
                                className="mt-2 btn-gold px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-sm"
                              >
                                <Plus className="h-3 w-3" />
                                Add to Order
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-12 text-center text-xs text-ivory-200/40">No items found in this section.</div>
                      )}
                    </div>
                  </div>

                  {/* Left Page Footer */}
                  <div className="pt-3.5 border-t border-white/5 flex items-center justify-between text-[10px] text-ivory-200/40 mt-3">
                    <span>Page {currentPage * 2 + 1}</span>
                    <span>THE OCEAN HEAVEN FINE DINING</span>
                  </div>
                </div>

                {/* ===== RIGHT PAGE ===== */}
                <div className="flex-1 p-5 sm:p-7 md:p-8 bg-gradient-to-bl from-[#0a1c30] via-[#0c223a] to-[#071727] flex flex-col justify-between relative min-h-[390px]">
                  {/* Gold Corner Dog-Ear Next Button */}
                  {currentPage < totalPages - 1 && (
                    <button
                      onClick={handleNextPage}
                      className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-gold-400 to-amber-600 rounded-bl-2xl flex items-center justify-center text-ocean-950 hover:scale-110 active:scale-95 transition-transform shadow-xl z-30 cursor-pointer"
                      title="Turn to Next Page"
                    >
                      <ChevronRight className="h-5 w-5 font-bold" />
                    </button>
                  )}

                  <div>
                    <div className="text-center mb-5 pb-3 border-b border-gold-400/20">
                      <span className="text-[9px] tracking-[0.35em] text-gold-300 font-bold uppercase">
                        CHEF&apos;S MASTER TASTING
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl text-ivory-50 font-light mt-0.5">
                        Grand Selections
                      </h4>
                    </div>

                    {/* Right Dishes */}
                    <div className="space-y-3.5">
                      {rightPageItems.length > 0 ? (
                        rightPageItems.map((item) => (
                          <div key={item.id} className="glass rounded-2xl p-3 sm:p-3.5 border border-gold-400/20 flex gap-3.5 items-center group hover:border-gold-400/50 transition-all bg-ocean-950/40">
                            <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0 shadow-md group-hover:scale-105 transition-transform" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <h5 className="font-display text-sm sm:text-base text-ivory-50 font-medium truncate">{item.name}</h5>
                                <span className="text-xs sm:text-sm font-bold text-gold-300 font-display">₹{item.price.toLocaleString('en-IN')}</span>
                              </div>
                              <p className="text-[11px] text-ivory-200/50 line-clamp-2 mt-0.5">{item.description}</p>
                              <button
                                onClick={() => {
                                  addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category }, restaurant.name);
                                }}
                                className="mt-2 btn-gold px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-sm"
                              >
                                <Plus className="h-3 w-3" />
                                Add to Order
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="h-44 flex flex-col items-center justify-center text-center">
                          <Sparkles className="h-8 w-8 text-gold-400/40 mb-2" />
                          <p className="text-xs text-ivory-200/40">End of Menu Selection</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Page Footer */}
                  <div className="pt-3.5 border-t border-white/5 flex items-center justify-between text-[10px] text-ivory-200/40 mt-3">
                    <span>SOMMELIER PAIRINGS AVAILABLE</span>
                    <span>Page {currentPage * 2 + 2}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Flip Navigation Controls Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-gold-400/20">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 0 || isFlipping}
                className="btn-ghost px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous Page
              </button>

              {/* Spread Indicator Dots */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setCurrentPage(idx); playScore(); }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentPage === idx ? 'w-6 bg-gold-400 shadow-[0_0_10px_#dcb24a]' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Go to page spread ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage >= totalPages - 1 || isFlipping}
                className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 disabled:opacity-30 cursor-pointer shadow-lg"
              >
                Next Page
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== STANDARD GRID VIEW ===================== */}
      {viewMode === 'grid' && (
        <div className="max-w-7xl mx-auto mb-16">
          {/* Dishes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedItems.map((item) => (
              <div key={item.id} className="glass rounded-3xl overflow-hidden group border border-white/10 hover:border-gold-400/40 transition-all duration-300 flex flex-col justify-between bg-ocean-950/60">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/30 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 glass-gold rounded-full px-3 py-1 text-xs font-bold text-gold-200">
                    ₹{item.price.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-widest text-gold-300 font-bold uppercase mb-1">{item.category}</p>
                    <h4 className="font-display text-lg text-ivory-50 font-medium mb-1.5">{item.name}</h4>
                    <p className="text-xs text-ivory-200/60 line-clamp-2 mb-4">{item.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category }, restaurant.name);
                    }}
                    className="btn-gold w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
