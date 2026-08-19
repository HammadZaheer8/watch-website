import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, Award, Truck, Star } from 'lucide-react'
import { allProducts, brands, categories, testimonials } from '../data'
import ProductCard from '../components/ProductCard'

import heroVideo from '../data/video.mp4'

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const dur = 2000
          const step = target / (dur / 16)
          let cur = 0
          const timer = setInterval(() => {
            cur = Math.min(cur + step, target)
            setCount(Math.floor(cur))
            if (cur >= target) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>
}

export default function Home() {
  const heroContent = {
    tag: 'New Collection 2026',
    title: 'Time Is\nThe Luxury',
    sub: 'Swiss mechanical mastery, delivered to your door. No advance payment required.',
    cta: 'Explore Collection',
    href: '/collections',
  }

  const bestSellers = allProducts.filter(p => p.isBestSeller).slice(0, 8)
  const newArrivals = allProducts.filter(p => p.isNew).slice(0, 4)
  const limitedEditions = allProducts.filter(p => p.isLimited).slice(0, 3)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[580px] overflow-hidden bg-[#0F172A]">
        <video
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl">
              <p className="section-tag mb-5 text-[#C5A059]">{heroContent.tag}</p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.98] mb-6 whitespace-pre-line">
                {heroContent.title}
              </h1>
              <p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed font-medium">{heroContent.sub}</p>
              <div className="flex flex-wrap gap-4">
                <Link to={heroContent.href} className="btn-gold relative px-8 py-4 rounded-sm flex items-center gap-3 overflow-hidden">
                  <span className="relative z-10">{heroContent.cta}</span>
                  <ArrowRight size={16} className="relative z-10" />
                </Link>
                <Link to="/shop" className="border border-white/30 bg-white/10 backdrop-blur-xs text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-sm flex items-center gap-2 font-semibold text-xs tracking-wider uppercase transition-all">
                  Shop All Watches
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-[#0F172A] border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: 40, suffix: '+', label: 'Luxury Models' },
            { value: 5, suffix: ' Brands', label: 'Swiss Manufactures' },
            { value: 1200, suffix: '+', label: 'Happy Collectors' },
            { value: 28, suffix: ' Years', label: 'of Excellence' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl md:text-4xl font-bold text-[#C5A059] mb-1 flex items-center justify-center">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-slate-300 text-xs tracking-widest uppercase font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Browse</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.slice(0, 8).map(cat => (
            <Link
              key={cat.id}
              to={`/shop?${cat.slug === 'new' ? 'filter=new' : cat.slug === 'bestseller' ? 'filter=bestseller' : cat.slug === 'luxury' || cat.slug === 'sports' ? `category=${cat.slug}` : `subcategory=${cat.slug}`}`}
              className="relative aspect-square overflow-hidden group rounded-sm shadow-xs border border-slate-200"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="font-display text-white font-semibold text-sm group-hover:text-[#C5A059] transition-colors">{cat.name}</h3>
                <p className="text-slate-300 text-[10px] tracking-widest uppercase font-medium">{cat.count} watches</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-tag mb-3">Most Popular</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">Best Sellers</h2>
          </div>
          <Link to="/shop?filter=bestseller" className="btn-outline-gold px-5 py-2.5 rounded-sm flex items-center gap-2 text-xs">
            View All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial split banner */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-sm aspect-[4/3] group shadow-sm border border-slate-200">
            <img
              src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&h=600&fit=crop&auto=format"
              alt="New arrivals"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent flex flex-col justify-center p-10">
              <p className="section-tag mb-3 text-[#C5A059]">Just In</p>
              <h3 className="font-display text-3xl font-bold text-white mb-4">New Arrivals</h3>
              <p className="text-slate-300 text-sm mb-6 max-w-xs leading-relaxed">The latest additions from Geneva's most prestigious ateliers.</p>
              <Link to="/shop?filter=new" className="btn-gold relative px-6 py-3 rounded-sm inline-flex items-center gap-2 overflow-hidden w-max text-xs">
                <span className="relative z-10">Discover Now</span>
                <ArrowRight size={13} className="relative z-10" />
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-sm aspect-[4/3] group shadow-sm border border-slate-200">
            <img
              src="https://images.unsplash.com/photo-1634140704051-58a787556cd1?w=800&h=600&fit=crop&auto=format"
              alt="Limited editions"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent flex flex-col justify-center p-10">
              <p className="section-tag mb-3 text-[#C5A059]">Exclusive</p>
              <h3 className="font-display text-3xl font-bold text-white mb-4">Limited Editions</h3>
              <p className="text-slate-300 text-sm mb-6 max-w-xs leading-relaxed">Numbered pieces destined to become tomorrow's collectibles.</p>
              <Link to="/shop?filter=limited" className="bg-white text-slate-900 border border-white hover:bg-slate-100 px-6 py-3 rounded-sm inline-flex items-center gap-2 w-max text-xs font-semibold tracking-wider uppercase transition-colors">
                View Limited <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-tag mb-3">Just Arrived</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">New Arrivals</h2>
          </div>
          <Link to="/shop?filter=new" className="btn-outline-gold px-5 py-2.5 rounded-sm flex items-center gap-2 text-xs">
            View All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Featured Brands */}
      <section className="bg-[#0F172A] border-y border-slate-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-tag mb-3 text-[#C5A059]">Our Partners</p>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Featured Brands</h2>
            <p className="text-slate-300 text-sm max-w-lg mx-auto font-medium">Authorized retailers of the world's most celebrated Swiss manufacture houses.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map(brand => (
              <Link
                key={brand.id}
                to={`/shop?brand=${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-[#1E293B] border border-slate-700 hover:border-[#C5A059] p-7 rounded-sm transition-all shadow-md group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#C5A059] transition-colors">{brand.name}</h3>
                    <p className="text-slate-400 text-xs tracking-widest">{brand.country} · Est. {brand.founded}</p>
                  </div>
                  <span className="text-[#C5A059] text-xs font-bold">{brand.watches} models</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">{brand.description}</p>
                <div className="flex items-center gap-2 mt-4 text-[#C5A059] text-xs font-semibold">
                  <span>View Collection</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Editions */}
      {limitedEditions.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <p className="section-tag mb-3">Exclusive Rarity</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-900">Limited Editions</h2>
            <p className="text-slate-600 text-sm mt-3 max-w-md mx-auto">Once sold, these pieces are gone forever. Collectible horology at its pinnacle.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {limitedEditions.map(p => (
              <div key={p.id} className="relative group overflow-hidden rounded-sm bg-white border border-slate-200 hover:border-slate-400 transition-all shadow-xs">
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="badge-limited">Limited Edition</span>
                    <span className="text-slate-900 text-xs font-bold">{p.brand}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2 group-hover:text-[#C5A059] transition-colors">{p.name}</h3>
                  <p className="text-slate-600 text-xs mb-4 leading-relaxed line-clamp-2">{p.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="price-tag">${p.price.toLocaleString()}</span>
                    <Link to={`/product/${p.id}`} className="btn-gold relative px-4 py-2 rounded-sm text-xs overflow-hidden">
                      <span className="relative z-10">View Details</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="bg-[#0F172A] border-y border-slate-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-tag mb-3 text-[#C5A059]">Our Promise</p>
            <h2 className="font-display text-4xl font-bold text-white">The Auros Difference</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: '100% Authentic', desc: 'Every watch certified genuine with full documentation and certificates of authenticity.' },
              { icon: Clock, title: '2-Year Warranty', desc: 'Comprehensive manufacturer warranty on all timepieces. Extended coverage available.' },
              { icon: Truck, title: 'Insured Delivery', desc: 'Every shipment fully insured with discreet, secure packaging and real-time tracking.' },
              { icon: Award, title: 'COD Available', desc: 'Cash on Delivery accepted. Pay when your watch arrives — no advance payment required.' },
            ].map((f, i) => (
              <div key={i} className="text-center group bg-[#1E293B] p-6 rounded-sm border border-slate-700 shadow-md">
                <div className="w-14 h-14 border border-[#C5A059]/40 bg-[#C5A059]/10 flex items-center justify-center mx-auto mb-5 rounded-full group-hover:bg-[#C5A059] group-hover:text-slate-950 transition-all">
                  <f.icon size={22} className="text-[#C5A059] group-hover:text-slate-950 transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-slate-300 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video section */}
      <section className="w-full pb-24 overflow-hidden">
        <div className="relative w-full aspect-video bg-slate-900">
          <iframe
            className="absolute inset-0 w-full h-full pointer-events-none border-0"
            src="https://www.youtube.com/embed/9_QsCLYs2mY?autoplay=1&mute=1&loop=1&playlist=9_QsCLYs2mY&controls=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&cc_load_policy=0"
            title="Auros Video Showcase"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{ pointerEvents: 'none' }}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#0F172A] border-y border-slate-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-tag mb-3 text-[#C5A059]">Social Proof</p>
            <h2 className="font-display text-4xl font-bold text-white">Collector Voices</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map(t => (
              <div key={t.id} className="bg-[#1E293B] border border-slate-700 p-6 rounded-sm transition-all shadow-md">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="text-[#C5A059]" fill="#C5A059" />
                  ))}
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-700">
                  <div className="w-8 h-8 bg-[#C5A059] rounded-full flex items-center justify-center text-slate-950 text-xs font-bold">{t.avatar}</div>
                  <div>
                    <p className="text-white text-xs font-semibold">{t.name}</p>
                    <p className="text-slate-400 text-[10px]">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram-style gallery */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-10">
          <p className="section-tag mb-3">@auroswatch</p>
          <h2 className="font-display text-4xl font-bold text-slate-900">Follow Our World</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            WATCH_IMAGES_GALLERY[0], WATCH_IMAGES_GALLERY[1], WATCH_IMAGES_GALLERY[2],
            WATCH_IMAGES_GALLERY[3], WATCH_IMAGES_GALLERY[4], WATCH_IMAGES_GALLERY[5],
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden group cursor-pointer rounded-sm border border-slate-200 shadow-2xs">
              <img src={img} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const WATCH_IMAGES_GALLERY = [
  'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=400&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1636639818651-d97365346a5c?w=400&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1634140704051-58a787556cd1?w=400&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=400&h=400&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1579543768549-96d37c1df78f?w=400&h=400&fit=crop&auto=format',
]
