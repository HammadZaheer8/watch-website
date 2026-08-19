import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, ArrowRight, ShoppingBag, Tag, X, Plus, Minus } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal, coupon, couponDiscount, applyCoupon, removeCoupon } = useApp()
  const [couponInput, setCouponInput] = useState('')
  const [couponMsg, setCouponMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const navigate = useNavigate()

  const shipping = cartTotal >= 500 ? 0 : 25
  const discount = Math.round(cartTotal * (couponDiscount / 100))
  const total = cartTotal - discount + shipping

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return
    const ok = applyCoupon(couponInput)
    if (ok) setCouponMsg({ type: 'success', text: `Coupon "${couponInput.toUpperCase()}" applied — ${couponDiscount}% off` })
    else setCouponMsg({ type: 'error', text: 'Invalid coupon code. Try LUXURY10, GOLD15, or WELCOME20.' })
    setCouponInput('')
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center py-24 px-6">
        <ShoppingBag size={60} className="text-slate-300 mb-6" />
        <h2 className="font-display text-4xl font-bold text-slate-900 mb-3">Your Cart Is Empty</h2>
        <p className="text-slate-600 mb-8 text-center max-w-sm font-medium">Discover our curated collection of luxury timepieces and find the watch you've been waiting for.</p>
        <Link to="/shop" className="btn-gold relative px-8 py-4 rounded-sm flex items-center gap-2 overflow-hidden">
          <span className="relative z-10">Explore Collection</span>
          <ArrowRight size={15} className="relative z-10" />
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="section-tag mb-2">Your Selection</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900">Shopping Cart</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cart.map(item => (
              <div key={item.product.id} className="bg-white border border-slate-200 rounded-sm p-5 flex gap-5 shadow-2xs">
                <Link to={`/product/${item.product.id}`} className="w-24 h-24 shrink-0 overflow-hidden rounded-sm bg-slate-100 border border-slate-200">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[#C5A059] text-[10px] tracking-widest uppercase font-bold mb-0.5">{item.product.brand}</p>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-display text-base font-semibold text-slate-900 hover:text-[#C5A059] transition-colors">{item.product.name}</h3>
                      </Link>
                      <p className="text-slate-500 text-xs mt-0.5">{item.product.movement} · {item.product.caseSize}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-400 hover:text-red-600 transition-colors shrink-0 p-1"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                      <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="quantity-btn rounded-l-sm">
                        <Minus size={10} />
                      </button>
                      <div className="w-10 h-8 flex items-center justify-center border-y border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold">
                        {item.quantity}
                      </div>
                      <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="quantity-btn rounded-r-sm">
                        <Plus size={10} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-900 font-bold text-base">${(item.product.price * item.quantity).toLocaleString()}</p>
                      {item.quantity > 1 && <p className="text-slate-400 text-[10px]">${item.product.price.toLocaleString()} each</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-2">
              <Link to="/shop" className="text-slate-900 text-xs font-bold hover:underline flex items-center gap-1">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white border border-slate-200 rounded-sm p-6 sticky top-28 shadow-2xs">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-6">Order Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">Subtotal</span>
                  <span className="text-slate-900 font-bold">${cartTotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-emerald-600 font-semibold">Coupon ({coupon})</span>
                    <span className="text-emerald-600 font-semibold">-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 font-medium">Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-600 font-semibold' : 'text-slate-900 font-bold'}>
                    {shipping === 0 ? 'Free' : `$${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-slate-400 text-[10px]">Free shipping on orders over $500</p>
                )}
              </div>

              <div className="divider-gold mb-6" />

              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-lg font-bold text-slate-900">Total</span>
                <span className="font-display text-2xl font-bold text-slate-900">${total.toLocaleString()}</span>
              </div>

              {/* Coupon */}
              {!coupon ? (
                <div className="mb-6">
                  <label className="sidebar-filter-title flex items-center gap-1.5 mb-3">
                    <Tag size={12} /> Coupon Code
                  </label>
                  {couponMsg && (
                    <div className={`text-xs mb-3 p-2.5 rounded-sm font-medium ${couponMsg.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                      {couponMsg.text}
                    </div>
                  )}
                  <div className="flex gap-0">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2.5 text-xs rounded-l-sm border border-slate-200 bg-slate-50 text-slate-900"
                    />
                    <button
                      onClick={handleApplyCoupon}
                      className="btn-gold relative px-4 py-2.5 text-xs rounded-r-sm overflow-hidden"
                    >
                      <span className="relative z-10">Apply</span>
                    </button>
                  </div>
                  <p className="text-slate-400 text-[10px] mt-2">Try: LUXURY10, GOLD15, WELCOME20</p>
                </div>
              ) : (
                <div className="mb-6 flex items-center justify-between bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-sm">
                  <span className="text-emerald-700 text-xs font-semibold">✓ {coupon} ({couponDiscount}% off)</span>
                  <button onClick={removeCoupon} className="text-slate-400 hover:text-red-600 transition-colors"><X size={13} /></button>
                </div>
              )}

              {/* Payment info */}
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 mb-6">
                <p className="text-slate-900 text-xs font-bold mb-1">💰 Cash on Delivery</p>
                <p className="text-slate-600 text-[11px] leading-relaxed font-medium">Pay when your watch arrives. No advance payment required. Secure insured delivery.</p>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn-gold relative w-full py-4 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">Proceed to Checkout</span>
                <ArrowRight size={14} className="relative z-10" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
