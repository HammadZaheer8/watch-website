import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Heart, ShoppingBag, GitCompare, Share2, Shield, Clock, Truck, ChevronRight, Star, Minus, Plus } from 'lucide-react'
import { allProducts, reviewsData } from '../data'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart, toggleWishlist, isWishlisted, addToCompare, isInCompare } = useApp()
  const navigate = useNavigate()

  const product = allProducts.find(p => p.id === id)
  const [mainImg, setMainImg] = useState(0)
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [zoom, setZoom] = useState({ active: false, x: 0, y: 0 })

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-display text-4xl text-slate-900 font-bold mb-4">Watch Not Found</h2>
        <p className="text-slate-600 mb-8 font-medium">This timepiece may have been sold or removed.</p>
        <Link to="/shop" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden">
          <span className="relative z-10">Browse Collection</span>
        </Link>
      </div>
    )
  }

  const related = allProducts.filter(p => p.id !== product.id && (p.category === product.category || p.brand === product.brand)).slice(0, 4)
  const reviews = reviewsData.filter(r => r.productId === product.id)

  const handleBuyNow = () => {
    addToCart(product, qty)
    navigate('/checkout')
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({ active: true, x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
  }

  const tabs = ['description', 'specifications', 'reviews', 'shipping', 'warranty']

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-xs text-slate-500 font-medium">
          <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-slate-900 transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-slate-900 transition-colors">{product.category}</Link>
          <ChevronRight size={10} />
          <span className="text-slate-900 font-semibold">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 mb-20">
          {/* Images */}
          <div>
            {/* Main image */}
            <div
              className="relative aspect-square overflow-hidden bg-slate-100 rounded-sm mb-3 cursor-crosshair border border-slate-200"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoom({ ...zoom, active: false })}
            >
              <img
                src={product.images[mainImg]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500"
                style={zoom.active ? {
                  transform: 'scale(1.8)',
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                } : {}}
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                {product.isNew && <span className="badge-new">New</span>}
                {product.isLimited && <span className="badge-limited">Limited</span>}
                {product.discount && <span className="badge-sale">-{product.discount}%</span>}
              </div>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImg(i)}
                  className={`w-20 h-20 shrink-0 overflow-hidden rounded-sm border-2 transition-all ${i === mainImg ? 'border-slate-900' : 'border-slate-200 hover:border-slate-400 bg-slate-50'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="section-tag mb-3">{product.brand}</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-2">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < Math.round(product.rating) ? 'text-[#C5A059]' : 'text-slate-300'} fill={i < Math.round(product.rating) ? '#C5A059' : '#CBD5E1'} />
                ))}
              </div>
              <span className="text-slate-600 text-sm font-medium">{product.rating} · {product.reviews} reviews</span>
            </div>

            <div className="divider-gold mb-6" />

            {/* Price */}
            <div className="flex items-end gap-4 mb-8">
              <span className="font-display text-4xl font-bold text-slate-900">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-slate-400 text-xl line-through">${product.originalPrice.toLocaleString()}</span>
                  <span className="badge-sale">{product.discount}% OFF</span>
                </>
              )}
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-8">{product.shortDescription}</p>

            {/* Key specs */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                ['Movement', product.movement],
                ['Case', product.caseMaterial],
                ['Case Size', product.caseSize],
                ['Water Resistance', product.waterResistance],
                ['Strap', product.strap],
                ['Crystal', product.crystalType],
              ].map(([label, value]) => (
                <div key={label} className="bg-slate-50 px-4 py-3 rounded-sm border border-slate-200">
                  <p className="text-slate-500 text-[10px] tracking-widest uppercase mb-0.5 font-semibold">{label}</p>
                  <p className="text-slate-900 text-xs font-semibold">{value}</p>
                </div>
              ))}
            </div>

            {/* Complications */}
            {product.complications.length > 0 && (
              <div className="mb-8">
                <p className="text-slate-500 text-[10px] tracking-widest uppercase mb-2 font-semibold">Complications</p>
                <div className="flex flex-wrap gap-2">
                  {product.complications.map(c => (
                    <span key={c} className="px-3 py-1 border border-slate-300 bg-slate-50 text-slate-800 text-xs rounded-sm font-medium">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-slate-600 text-xs tracking-wider uppercase font-semibold">Quantity</p>
              <div className="flex items-center">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="quantity-btn rounded-l-sm">
                  <Minus size={12} />
                </button>
                <div className="w-12 h-8 flex items-center justify-center border-y border-slate-300 bg-slate-50 text-slate-900 text-sm font-semibold">
                  {qty}
                </div>
                <button onClick={() => setQty(q => q + 1)} className="quantity-btn rounded-r-sm">
                  <Plus size={12} />
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={() => addToCart(product, qty)}
                className="btn-gold relative flex-1 py-4 rounded-sm flex items-center justify-center gap-2 overflow-hidden"
              >
                <ShoppingBag size={15} className="relative z-10" />
                <span className="relative z-10">Add to Cart</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="btn-outline-gold flex-1 py-4 rounded-sm flex items-center justify-center gap-2"
              >
                Buy Now
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex items-center gap-2 text-xs font-semibold transition-all px-4 py-2 border rounded-sm ${
                  isWishlisted(product.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-white hover:border-slate-900 hover:text-slate-900'
                }`}
              >
                <Heart size={13} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
                {isWishlisted(product.id) ? 'Wishlisted' : 'Wishlist'}
              </button>
              <button
                onClick={() => addToCompare(product)}
                className={`flex items-center gap-2 text-xs font-semibold transition-all px-4 py-2 border rounded-sm ${
                  isInCompare(product.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-white hover:border-slate-900 hover:text-slate-900'
                }`}
              >
                <GitCompare size={13} />
                Compare
              </button>
              <button className="flex items-center gap-2 text-xs text-slate-700 font-semibold hover:text-slate-900 transition-colors px-4 py-2 border border-slate-200 bg-white hover:border-slate-900 rounded-sm">
                <Share2 size={13} />
                Share
              </button>
            </div>

            {/* Guarantees */}
            <div className="mt-8 grid grid-cols-3 gap-3 pt-8 border-t border-slate-200">
              {[
                { icon: Shield, label: 'Authentic Certified' },
                { icon: Clock, label: '2-Year Warranty' },
                { icon: Truck, label: 'Insured Delivery' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={16} className="text-slate-900" />
                  <span className="text-slate-600 text-[10px] tracking-wider font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-xs tracking-widest uppercase font-semibold shrink-0 transition-all ${
                  activeTab === tab ? 'tab-active' : 'tab-inactive hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="pt-8">
            {activeTab === 'description' && (
              <div className="max-w-3xl">
                <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">{product.description}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {product.tags.map(tag => (
                    <div key={tag} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <span className="w-1.5 h-1.5 bg-slate-900 rounded-full shrink-0" />
                      <span className="capitalize">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="max-w-2xl">
                <div className="space-y-0 border border-slate-200 rounded-sm overflow-hidden">
                  {[
                    ['Brand', product.brand],
                    ['Model', product.name],
                    ['Movement', product.movement],
                    ['Case Material', product.caseMaterial],
                    ['Dial Color', product.dialColor],
                    ['Case Size', product.caseSize],
                    ['Thickness', product.thickness],
                    ['Crystal', product.crystalType],
                    ['Strap', product.strap],
                    ['Water Resistance', product.waterResistance],
                    ...(product.powerReserve ? [['Power Reserve', product.powerReserve]] : []),
                    ['Complications', product.complications.join(', ')],
                  ].map(([label, value], i) => (
                    <div key={label} className={`flex items-start py-3.5 ${i % 2 === 0 ? 'bg-slate-50' : 'bg-white'} px-4`}>
                      <span className="text-slate-500 text-xs w-44 shrink-0 tracking-wider font-semibold">{label}</span>
                      <span className="text-slate-900 text-xs font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-3xl">
                {/* Summary */}
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-sm mb-8 flex items-center gap-8">
                  <div className="text-center">
                    <div className="font-display text-6xl font-bold text-slate-900">{product.rating}</div>
                    <div className="flex justify-center gap-0.5 my-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill="#C5A059" className="text-[#C5A059]" />
                      ))}
                    </div>
                    <p className="text-slate-500 text-xs font-medium">{product.reviews} reviews</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(r => (
                      <div key={r} className="flex items-center gap-3 mb-1.5">
                        <span className="text-slate-500 text-xs w-3 font-semibold">{r}</span>
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-slate-900 rounded-full"
                            style={{ width: r >= Math.round(product.rating) ? `${(6 - r) * 15 + 40}%` : `${(6 - r) * 5}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review list */}
                <div className="space-y-5">
                  {(reviews.length ? reviews : [{
                    id: 'r-gen',
                    name: 'Verified Collector',
                    rating: 5,
                    date: '2026-06-01',
                    title: 'Exceptional Quality',
                    body: 'Remarkable craftsmanship and attention to detail. The watch exceeded all my expectations and arrived beautifully packaged.',
                    verified: true,
                  }]).map(r => (
                    <div key={r.id} className="bg-white border border-slate-200 p-6 rounded-sm shadow-2xs">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex gap-0.5 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={12} fill={i < r.rating ? '#C5A059' : '#CBD5E1'} className={i < r.rating ? 'text-[#C5A059]' : 'text-slate-300'} />
                            ))}
                          </div>
                          <h4 className="text-slate-900 font-semibold text-sm">{r.title}</h4>
                        </div>
                        <span className="text-slate-400 text-xs">{new Date(r.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                      </div>
                      <p className="text-slate-600 text-xs leading-relaxed">{r.body}</p>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                        <div className="w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                          {r.name[0]}
                        </div>
                        <span className="text-slate-900 text-xs font-semibold">{r.name}</span>
                        {r.verified && <span className="text-emerald-600 text-[10px] font-semibold">✓ Verified Purchase</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-2xl text-slate-600 text-sm leading-relaxed space-y-4 font-medium">
                <p>All orders are shipped with full insurance coverage matching the purchase value of the timepiece.</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Standard Delivery', time: '3–5 business days', cost: 'Free over $500, otherwise $25' },
                    { title: 'Express Delivery', time: '1–2 business days', cost: '$75 flat rate' },
                  ].map(opt => (
                    <div key={opt.title} className="bg-slate-50 border border-slate-200 p-5 rounded-sm">
                      <h4 className="text-slate-900 font-bold mb-1">{opt.title}</h4>
                      <p className="text-[#C5A059] text-xs mb-1 font-semibold">{opt.time}</p>
                      <p className="text-slate-500 text-xs">{opt.cost}</p>
                    </div>
                  ))}
                </div>
                <p>Cash on Delivery is available. Payment is collected upon delivery in your local currency — no advance payment required.</p>
              </div>
            )}

            {activeTab === 'warranty' && (
              <div className="max-w-2xl text-slate-600 text-sm leading-relaxed space-y-4 font-medium">
                <p>This timepiece carries a <span className="text-slate-900 font-bold">2-year manufacturer's warranty</span> covering defects in materials and workmanship.</p>
                <p>The warranty does not cover: damage from misuse, unauthorized servicing, water damage beyond stated resistance, or normal wear.</p>
                <p>Extended warranty through our Horological Protection Plan extends coverage to 5 years and includes one complimentary service.</p>
                <Link to="/warranty" className="text-slate-900 text-xs font-bold hover:underline">Read full warranty terms →</Link>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="section-tag mb-2">You May Also Like</p>
                <h2 className="font-display text-3xl font-bold text-slate-900">Related Watches</h2>
              </div>
              <Link to="/shop" className="btn-outline-gold px-4 py-2 rounded-sm text-xs flex items-center gap-1">
                View All <ChevronRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
