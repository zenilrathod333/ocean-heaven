import { useState, useEffect, useRef } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { playClick, playSuccess, playScore } from '@/lib/sound';

interface DropParticle {
  id: number;
  startX: number;
  startY: number;
  image: string;
}

export default function CartDrawer() {
  const { cart, updateQuantity, removeFromCart, cartTotal, placeOrder, user, cartVenue } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'cart' | 'details' | 'confirmed'>('cart');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState('');
  
  // Notification Toast state
  const [notification, setNotification] = useState<{ name: string; count: number; price: number } | null>(null);
  const prevCountRef = useRef(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const [dropParticles, setDropParticles] = useState<DropParticle[]>([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Detect when items are added to cart to trigger drop animation and notification
  useEffect(() => {
    if (totalItems > prevCountRef.current && cart.length > 0) {
      const lastItem = cart[cart.length - 1];
      setNotification({
        name: lastItem.name,
        count: totalItems,
        price: lastItem.price,
      });
      setIsBouncing(true);
      playScore();

      // Spawn falling particle animation towards the bottom-right cart
      const particleId = Date.now();
      const pX = window.innerWidth / 2 + (Math.random() * 200 - 100);
      const pY = window.innerHeight / 2 - 100;
      setDropParticles((prev) => [...prev, { id: particleId, startX: pX, startY: pY, image: lastItem.image }]);

      setTimeout(() => {
        setDropParticles((prev) => prev.filter((p) => p.id !== particleId));
      }, 700);

      const bounceTimer = setTimeout(() => setIsBouncing(false), 600);
      const notifTimer = setTimeout(() => setNotification(null), 3800);

      return () => {
        clearTimeout(bounceTimer);
        clearTimeout(notifTimer);
      };
    }
    prevCountRef.current = totalItems;
  }, [totalItems, cart]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    playClick();
  };

  const handlePlaceOrder = () => {
    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    const order = placeOrder(name, email);
    if (order) {
      setOrderRef(order.ref);
      setStep('confirmed');
      playSuccess();
    }
  };

  const handleReset = () => {
    setIsOpen(false);
    setTimeout(() => setStep('cart'), 300);
  };

  return (
    <>
      {/* Flying Item Drop Particles into Mini Cart */}
      {dropParticles.map((p) => (
        <div
          key={p.id}
          className="fixed pointer-events-none z-[160] w-12 h-12 rounded-xl overflow-hidden shadow-2xl border-2 border-gold-400"
          style={{
            left: `${p.startX}px`,
            top: `${p.startY}px`,
            animation: 'flyDropIntoCart 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
          }}
        >
          <img src={p.image} alt="Cart item" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Floating Notification Toast above the Tiny Cart */}
      {notification && (
        <div
          className="fixed bottom-24 right-6 z-[145] max-w-xs glass-gold rounded-2xl p-3 shadow-[0_10px_35px_rgba(220,178,74,0.35)] border border-gold-400/50 animate-slide-up flex items-center gap-3 cursor-pointer"
          onClick={() => { setIsOpen(true); setNotification(null); }}
        >
          <div className="w-8 h-8 rounded-full bg-gold-500/30 flex items-center justify-center flex-shrink-0 text-gold-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-wider text-gold-300 uppercase font-semibold">ADDED TO CART</span>
              <span className="text-[10px] text-ivory-200/60">{notification.count} {notification.count === 1 ? 'item' : 'items'}</span>
            </div>
            <p className="text-xs font-medium text-ivory-50 truncate mt-0.5">{notification.name}</p>
            <p className="text-[10px] text-gold-200">₹{notification.price.toLocaleString('en-IN')}</p>
          </div>
        </div>
      )}

      {/* Tiny Floating Cart Button (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[140]">
        <button
          onClick={handleToggle}
          className={`group relative flex items-center gap-2.5 glass-dark rounded-full pl-3.5 pr-4 py-2.5 border transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.6)] ${
            totalItems > 0
              ? 'border-gold-400/60 hover:border-gold-300 bg-ocean-950/80 hover:scale-105'
              : 'border-white/10 opacity-80 hover:opacity-100'
          } ${isBouncing ? 'animate-bounce shadow-[0_0_25px_rgba(220,178,74,0.6)] scale-110' : ''}`}
          aria-label="Open Cart"
        >
          <div className="relative">
            <ShoppingBag className={`h-5 w-5 transition-colors ${totalItems > 0 ? 'text-gold-300' : 'text-ivory-200'}`} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2.5 h-4 w-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-[10px] font-bold text-ocean-950 flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </div>
          
          <div className="flex flex-col text-left">
            <span className="text-[9px] tracking-widest text-gold-300 uppercase font-medium">CART</span>
            <span className="text-xs font-bold text-ivory-50">
              {totalItems > 0 ? `₹${cartTotal.toLocaleString('en-IN')}` : 'Empty'}
            </span>
          </div>
        </button>

        {/* Compact Floating Cart Modal / Sheet */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 w-[340px] sm:w-[380px] glass-dark rounded-3xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-gold-400/30 flex flex-col max-h-[80vh] overflow-hidden animate-scale-up">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg glass-gold flex items-center justify-center">
                  <ShoppingBag className="h-4 w-4 text-gold-300" />
                </div>
                <div>
                  <h3 className="font-display text-sm text-ivory-50 font-medium">
                    {step === 'confirmed' ? 'Order Placed' : cartVenue || 'Your Order'}
                  </h3>
                  <p className="text-[10px] text-ivory-200/50">{totalItems} {totalItems === 1 ? 'item' : 'items'} in cart</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full glass flex items-center justify-center text-ivory-200 hover:text-ivory-50 transition"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Cart Step */}
            {step === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto py-3 space-y-2.5 max-h-[300px]">
                  {cart.length === 0 ? (
                    <div className="text-center py-8">
                      <ShoppingBag className="h-10 w-10 text-ivory-200/20 mx-auto mb-2" />
                      <p className="text-xs text-ivory-200/50">Your cart is empty</p>
                      <p className="text-[10px] text-gold-300/60 mt-1">Browse Dining or Lounge to add items</p>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.id} className="glass rounded-xl p-2.5 flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-medium text-ivory-50 truncate">{item.name}</h4>
                          <p className="text-[11px] text-gold-300">₹{item.price.toLocaleString('en-IN')}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="glass rounded px-1.5 py-0.5 text-xs text-ivory-200 hover:text-gold-300 transition"
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="text-xs text-ivory-50 font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="glass rounded px-1.5 py-0.5 text-xs text-ivory-200 hover:text-gold-300 transition"
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-auto text-ivory-200/40 hover:text-red-400 transition"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-xs font-semibold text-gold-200">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="pt-3 border-t border-white/5 space-y-3">
                    <div className="flex justify-between items-center px-1">
                      <span className="text-xs tracking-widest text-ivory-200/60">SUBTOTAL</span>
                      <span className="text-base font-display text-gold-300 font-bold">₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      onClick={() => { setStep('details'); playClick(); }}
                      className="btn-gold w-full py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
                    >
                      Checkout
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Details Step */}
            {step === 'details' && (
              <div className="py-3 space-y-3 max-h-[360px] overflow-y-auto">
                <button
                  onClick={() => setStep('cart')}
                  className="text-[11px] text-ivory-200/60 hover:text-gold-300 transition"
                >
                  ← Back to cart
                </button>
                <div>
                  <label className="block text-[10px] tracking-widest text-ivory-200/60 mb-1">GUEST NAME</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full glass rounded-xl px-3 py-2 text-xs text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest text-ivory-200/60 mb-1">ROOM / SUITE EMAIL</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full glass rounded-xl px-3 py-2 text-xs text-ivory-50 placeholder-ivory-200/30 outline-none focus:border-gold-400/50"
                    placeholder="guest@oceanheaven.in"
                  />
                </div>
                {error && <p className="text-[10px] text-red-400">{error}</p>}
                
                <div className="glass rounded-xl p-3 space-y-1 text-xs">
                  <div className="flex justify-between text-ivory-200/80">
                    <span>Items ({totalItems})</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gold-300 pt-1 border-t border-white/5">
                    <span>Total Due</span>
                    <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="btn-gold w-full py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  Confirm &amp; Charge
                </button>
              </div>
            )}

            {/* Confirmed Step */}
            {step === 'confirmed' && (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center mx-auto text-gold-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-display text-lg text-ivory-50">Order Received!</h4>
                <p className="text-[11px] text-ivory-200/60">Your order is being prepared with exquisite care.</p>
                <div className="glass rounded-xl p-2.5 text-center">
                  <p className="text-[9px] tracking-widest text-ivory-200/50">ORDER REF</p>
                  <p className="text-sm font-bold text-gold-300 font-display">{orderRef}</p>
                </div>
                <button
                  onClick={handleReset}
                  className="btn-ghost w-full py-2 rounded-xl text-xs"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes flyDropIntoCart {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(calc(100vw - 80px - var(--start-x, 50%)), calc(100vh - 80px - var(--start-y, 50%))) scale(0.1);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}

