import React, { useState } from 'react';
import { Header } from './components/Header';
import { UniversitySelectorModal } from './components/UniversitySelectorModal';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { PriceComparisonView } from './components/PriceComparisonView';
import { FoodAndDiningView } from './components/FoodAndDiningView';
import { SecondHandAndRentalsView } from './components/SecondHandAndRentalsView';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { CartAndCheckoutDrawer } from './components/CartAndCheckoutDrawer';
import { VendorPortalView } from './components/VendorPortalView';
import { PostListingModal } from './components/PostListingModal';
import { StudentVerificationModal } from './components/StudentVerificationModal';
import { StudentGracePeriodBanner } from './components/StudentGracePeriodBanner';
import { FoodVendorMapView } from './components/FoodVendorMapView';
import { Footer } from './components/Footer';

import { UNIVERSITIES, PRODUCTS, VENDORS, SECONDHAND_LISTINGS } from './data/mockData';
import { CategoryType, University, Product, CartItem, SecondHandListing, StudentVerificationState } from './types';
import { Sparkles, ShoppingBag, ShieldCheck, Zap, ArrowRight, Gift, Tag, Store } from 'lucide-react';

export default function App() {
  const [currentUniversity, setCurrentUniversity] = useState<University>(UNIVERSITIES[0]);
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Student verification and grace period state
  const [studentState, setStudentState] = useState<StudentVerificationState>({
    isVerifiedStudent: true,
    studentMonthsActive: 1, // Month 1 (0% surcharge / Original Price)
    studentIdNumber: 'UG-2026-88492',
    studentEmail: 'student@st.ug.edu.gh'
  });

  // Modals & Drawers state
  const [isUniversityModalOpen, setIsUniversityModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isVendorView, setIsVendorView] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: `cart_${Date.now()}_${Math.random()}`, product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddSecondHandListing = (listing: SecondHandListing) => {
    SECONDHAND_LISTINGS.unshift(listing);
    setActiveCategory('secondhand');
  };

  // Filter products by search query and category
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.vendorName.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeCategory === 'all') return matchesSearch;
    if (activeCategory === 'ecommerce') return matchesSearch && p.category === 'ecommerce';
    if (activeCategory === 'rentals') return matchesSearch && p.category === 'rentals';
    if (activeCategory === 'gifts') return matchesSearch && p.category === 'gifts';
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 font-sans antialiased flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        currentUniversity={currentUniversity}
        onOpenUniversityModal={() => setIsUniversityModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        isVendorView={isVendorView}
        setIsVendorView={setIsVendorView}
        onOpenPostModal={() => setIsPostModalOpen(true)}
        studentState={studentState}
        onOpenStudentModal={() => setIsStudentModalOpen(true)}
      />

      {/* Student Grace Period & 20% Policy Banner */}
      <StudentGracePeriodBanner
        studentState={studentState}
        currentUniversity={currentUniversity}
        onOpenModal={() => setIsStudentModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 space-y-6">
        {/* If in Partner/Vendor Hub Mode */}
        {isVendorView ? (
          <VendorPortalView currency={currentUniversity} />
        ) : (
          <>
            {/* Category Navigation Bar */}
            <CategoryNav activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

            {/* Dynamic View rendering based on active category */}
            {activeCategory === 'map' && (
              <FoodVendorMapView
                currentUniversity={currentUniversity}
                studentState={studentState}
                onAddToCart={handleAddToCart}
              />
            )}

            {activeCategory === 'comparison' && (
              <PriceComparisonView
                currency={currentUniversity}
                studentState={studentState}
                onAddToCart={handleAddToCart}
                onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
              />
            )}

            {activeCategory === 'food' && (
              <FoodAndDiningView
                currency={currentUniversity}
                studentState={studentState}
                onAddToCart={handleAddToCart}
              />
            )}

            {(activeCategory === 'secondhand' || activeCategory === 'rentals') && (
              <SecondHandAndRentalsView
                currency={currentUniversity}
                studentState={studentState}
                onAddToCart={handleAddToCart}
                onOpenPostModal={() => setIsPostModalOpen(true)}
              />
            )}

            {(activeCategory === 'all' || activeCategory === 'ecommerce' || activeCategory === 'gifts') && (
              <div className="space-y-8">
                {/* Hero Feature Banner if category is All */}
                {activeCategory === 'all' && (
                  <div className="bg-[#0F0F12] border border-white/10 p-6 sm:p-10 rounded-3xl relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 max-w-2xl space-y-3">
                      <div className="inline-flex items-center gap-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>University Super App OS</span>
                      </div>
                      <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                        Everything You Need at {currentUniversity.name}
                      </h1>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Discover electronics, dorm dining, 15-minute food delivery, equipment rentals, secondhand trading, and custom exam survival gifts with Atlas AI copilot.
                      </p>

                      <div className="pt-3 flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => setIsAiAssistantOpen(true)}
                          className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-5 py-2.5 rounded-2xl text-xs flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                        >
                          <Sparkles className="w-4 h-4 text-amber-300" />
                          <span>Launch Atlas AI Copilot</span>
                        </button>
                        <button
                          onClick={() => setActiveCategory('comparison')}
                          className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold px-4 py-2.5 rounded-2xl text-xs border border-white/10 transition-all"
                        >
                          Price Comparison Engine →
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Vendors Row */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                      <Store className="w-5 h-5 text-indigo-400" />
                      <span>Verified Campus Vendors & Merchants</span>
                    </h2>
                    <span className="text-xs text-slate-400 font-medium">{VENDORS.length} Official Stores</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {VENDORS.map((v) => (
                      <div
                        key={v.id}
                        className="p-3 bg-[#141418] border border-white/5 hover:border-indigo-500/40 rounded-2xl transition-all cursor-pointer group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl mb-2 group-hover:scale-110 transition-transform">
                          {v.logo}
                        </div>
                        <h4 className="font-bold text-xs text-white truncate">{v.name}</h4>
                        <p className="text-[10px] text-slate-400">{v.deliveryTime}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Catalog Grid */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                      <Tag className="w-5 h-5 text-indigo-400" />
                      <span>
                        {activeCategory === 'all'
                          ? 'Featured Student Products & Rentals'
                          : activeCategory === 'ecommerce'
                          ? 'Campus E-Commerce Catalog'
                          : 'Custom Gift Packages & Express Items'}
                      </span>
                    </h2>
                    <span className="text-xs text-slate-400 font-medium">
                      Showing {filteredProducts.length} Items
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        currency={currentUniversity}
                        studentState={studentState}
                        onAddToCart={handleAddToCart}
                        onComparePrice={() => setActiveCategory('comparison')}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        currentUniversity={currentUniversity}
        onOpenUniversityModal={() => setIsUniversityModalOpen(true)}
      />

      {/* Modals and Drawers */}
      <StudentVerificationModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        studentState={studentState}
        onUpdateStudentState={(newState) => setStudentState(newState)}
        currentUniversity={currentUniversity}
      />

      <UniversitySelectorModal
        isOpen={isUniversityModalOpen}
        onClose={() => setIsUniversityModalOpen(false)}
        currentUniversity={currentUniversity}
        onSelectUniversity={(uni) => setCurrentUniversity(uni)}
      />

      <AiAssistantDrawer
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        currentUniversity={currentUniversity}
        onAddToCart={handleAddToCart}
      />

      <CartAndCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currency={currentUniversity}
        studentState={studentState}
      />

      <PostListingModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        currentUniversity={currentUniversity}
        onAddListing={handleAddSecondHandListing}
      />
    </div>
  );
}
