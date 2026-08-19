import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronRight, Send } from 'lucide-react'
import { blogPosts, faqs, brands, allProducts } from '../data'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

/* ---- Collections ---- */
export function Collections() {
  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="section-tag mb-3">Our Collections</p>
          <h1 className="font-display text-5xl font-bold text-slate-900 mb-4">Curated Collections</h1>
          <p className="text-slate-600 max-w-xl mx-auto text-sm font-medium">Five legendary Swiss houses. Forty timepieces. Each one a testament to horological mastery.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {brands.map(brand => {
            const brandProducts = allProducts.filter(p => p.brand === brand.name).slice(0, 3)
            return (
              <div key={brand.id} className="bg-white border border-slate-200 hover:border-slate-400 rounded-sm overflow-hidden transition-all shadow-2xs group">
                <div className="grid grid-cols-3 h-36 overflow-hidden bg-slate-100 border-b border-slate-200">
                  {brandProducts.map(p => (
                    <div key={p.id} className="overflow-hidden"><img src={p.images[0]} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                  ))}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-[#C5A059] transition-colors">{brand.name}</h3>
                      <p className="text-slate-500 text-xs font-medium">{brand.country} · Est. {brand.founded}</p>
                    </div>
                    <span className="text-slate-900 text-xs font-bold">{brand.watches} models</span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-2">{brand.description}</p>
                  <Link to={`/shop?brand=${brand.name.toLowerCase().replace(/\s+/g, '-')}`} className="text-slate-900 font-bold text-xs flex items-center gap-1 hover:gap-2 transition-all">
                    Explore Collection <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
        <div className="text-center">
          <Link to="/shop" className="btn-gold relative inline-flex px-10 py-4 rounded-sm items-center gap-2 overflow-hidden">
            <span className="relative z-10">Shop All 40+ Watches</span>
            <ChevronRight size={15} className="relative z-10" />
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ---- Wishlist ---- */
export function Wishlist() {
  const { wishlist } = useApp()
  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="section-tag mb-2">Saved Watches</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">My Wishlist</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">{wishlist.length} {wishlist.length === 1 ? 'watch' : 'watches'} saved</p>
        </div>
        {wishlist.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-sm border border-slate-200">
            <p className="font-display text-3xl text-slate-900 font-bold mb-4">Your wishlist is empty</p>
            <p className="text-slate-600 mb-8 font-medium">Save watches you love by clicking the heart icon.</p>
            <Link to="/shop" className="btn-gold relative px-8 py-4 rounded-sm overflow-hidden inline-block">
              <span className="relative z-10">Explore Collection</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---- Compare ---- */
export function Compare() {
  const { compareList, removeFromCompare } = useApp()
  const fields: [string, (p: (typeof allProducts)[0]) => string][] = [
    ['Brand', p => p.brand],
    ['Movement', p => p.movement],
    ['Case Material', p => p.caseMaterial],
    ['Dial Color', p => p.dialColor],
    ['Strap', p => p.strap],
    ['Case Size', p => p.caseSize],
    ['Water Resistance', p => p.waterResistance],
    ['Crystal', p => p.crystalType],
    ['Rating', p => `${p.rating} ★ (${p.reviews} reviews)`],
    ['Price', p => `$${p.price.toLocaleString()}`],
  ]

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="section-tag mb-2">Side by Side</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">Compare Watches</h1>
        </div>
        {compareList.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-sm border border-slate-200">
            <p className="font-display text-3xl text-slate-900 font-bold mb-4">No watches selected</p>
            <p className="text-slate-600 mb-8 font-medium">Add up to 4 watches to compare their specifications.</p>
            <Link to="/shop" className="btn-gold relative px-8 py-4 rounded-sm overflow-hidden inline-block">
              <span className="relative z-10">Browse Watches</span>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="w-40 shrink-0" />
                  {compareList.map(p => (
                    <th key={p.id} className="p-4 text-left">
                      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-2xs">
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4">
                          <p className="text-[#C5A059] text-[10px] tracking-widest uppercase font-bold">{p.brand}</p>
                          <p className="font-display text-sm font-bold text-slate-900">{p.name}</p>
                          <button onClick={() => removeFromCompare(p.id)} className="text-slate-400 hover:text-red-600 font-semibold text-[10px] mt-1">Remove</button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fields.map(([label, getValue]) => (
                  <tr key={label} className="border-b border-slate-200">
                    <td className="py-4 px-2 text-slate-600 text-xs font-bold tracking-wider">{label}</td>
                    {compareList.map(p => (
                      <td key={p.id} className="py-4 px-4 text-slate-900 text-sm font-semibold">{getValue(p)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---- Search ---- */
export function Search() {
  const location = useLocation()
  const q = new URLSearchParams(location.search).get('q') ?? ''
  const results = allProducts.filter(p =>
    `${p.name} ${p.brand} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="section-tag mb-2">Search Results</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">"{q}"</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">{results.length} results found</p>
        </div>
        {results.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-sm border border-slate-200">
            <p className="font-display text-3xl text-slate-900 font-bold mb-4">No results for "{q}"</p>
            <Link to="/shop" className="btn-gold relative px-8 py-4 rounded-sm overflow-hidden inline-block">
              <span className="relative z-10">Browse All Watches</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---- Track Order ---- */
export function TrackOrder() {
  const location = useLocation()
  const [trackingNum, setTrackingNum] = useState(location.state?.tracking ?? '')
  const [result, setResult] = useState<null | 'found' | 'not-found'>(null)

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    setResult(trackingNum.length >= 5 ? 'found' : 'not-found')
  }

  const steps = [
    { label: 'Order Confirmed', date: 'Aug 1, 2026', done: true },
    { label: 'Packed & Dispatched', date: 'Aug 2, 2026', done: true },
    { label: 'In Transit', date: 'Aug 3, 2026', done: false },
    { label: 'Out for Delivery', date: 'Aug 4, 2026', done: false },
    { label: 'Delivered', date: 'Aug 5, 2026', done: false },
  ]

  return (
    <div className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-tag mb-3">Real-time Tracking</p>
          <h1 className="font-display text-4xl font-bold text-slate-900 mb-4">Track Your Order</h1>
          <p className="text-slate-600 text-sm font-medium">Enter your tracking number to see live status updates.</p>
        </div>
        <form onSubmit={handle} className="flex gap-0 mb-8">
          <input
            value={trackingNum}
            onChange={e => setTrackingNum(e.target.value)}
            placeholder="e.g. TRKABCD1234"
            className="flex-1 px-5 py-4 text-sm rounded-l-sm bg-slate-50 border border-slate-200 text-slate-900"
          />
          <button type="submit" className="btn-gold relative px-6 py-4 rounded-r-sm text-xs overflow-hidden">
            <span className="relative z-10">Track</span>
          </button>
        </form>
        {result === 'not-found' && (
          <div className="text-center py-8 text-slate-600 font-medium">
            <p className="text-sm">No order found for tracking number "{trackingNum}". Please check and try again.</p>
          </div>
        )}
        {result === 'found' && (
          <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="text-slate-900 text-xs font-bold tracking-widest uppercase mb-1">Tracking</p>
                <p className="font-display text-2xl font-bold text-slate-900">{trackingNum}</p>
              </div>
              <span className="badge-new">In Transit</span>
            </div>
            <div className="space-y-0">
              {steps.map((s, i) => (
                <div key={s.label} className="flex items-start gap-4 pb-6 relative">
                  {i < steps.length - 1 && (
                    <div className={`absolute left-3.5 top-7 w-0.5 h-full ${s.done ? 'bg-slate-900' : 'bg-slate-200'}`} />
                  )}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${s.done ? 'bg-slate-900 text-white' : 'border-2 border-slate-200 bg-slate-50'}`}>
                    {s.done ? <span className="text-white text-xs font-bold">✓</span> : <span className="w-2 h-2 rounded-full bg-slate-300" />}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${s.done ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</p>
                    <p className="text-slate-500 text-xs">{s.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---- About ---- */
export function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[48vh] overflow-hidden bg-slate-100">
        <img src="https://images.unsplash.com/photo-1662333084914-3eea84762671?w=1600&h=800&fit=crop&auto=format" alt="Auros Story" className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-16">
            <p className="section-tag mb-3">Est. 1998, Geneva</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-slate-900">Our Story</h1>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <p className="section-tag mb-4">Who We Are</p>
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-6">28 Years of Horological Excellence</h2>
            <div className="space-y-4 text-slate-600 text-sm leading-relaxed font-medium">
              <p>Founded in Geneva in 1998, Auros began as a single-room boutique on Rue du Rhône with a singular mission: to connect discerning collectors with the world's greatest mechanical timepieces without compromise.</p>
              <p>Today, we are an authorized retailer for five of Switzerland's most prestigious independent manufactures, curating a collection of over forty timepieces that spans from entry-level luxury to ultra-high complications.</p>
              <p>Our team of certified horologists — many trained at the Patek Philippe School of Watchmaking — provides the expertise that transforms a purchase into an informed investment.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-sm overflow-hidden border border-slate-200 shadow-2xs">
              <img src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500&h=500&fit=crop&auto=format" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded-sm overflow-hidden mt-6 border border-slate-200 shadow-2xs">
              <img src="https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=500&h=500&fit=crop&auto=format" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {[
            { n: '28', unit: 'Years', label: 'of Excellence' },
            { n: '40+', unit: 'Watches', label: 'Curated Selection' },
            { n: '1,200+', unit: 'Collectors', label: 'Trust Auros' },
          ].map(s => (
            <div key={s.n} className="bg-slate-50 border border-slate-200 p-8 rounded-sm text-center">
              <p className="font-display text-5xl font-bold text-slate-900 mb-1">{s.n}</p>
              <p className="text-slate-900 font-bold text-sm">{s.unit}</p>
              <p className="text-slate-500 text-xs mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- Blog ---- */
export function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', ...new Set(blogPosts.map(p => p.category))]
  const filtered = activeCategory === 'All' ? blogPosts : blogPosts.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="section-tag mb-3">Horological Insights</p>
          <h1 className="font-display text-5xl font-bold text-slate-900">The Auros Journal</h1>
        </div>
        <div className="flex items-center gap-3 justify-center mb-10 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs tracking-widest uppercase rounded-sm border font-semibold transition-all ${activeCategory === cat ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600 hover:border-slate-900 bg-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(post => (
            <Link key={post.id} to={`/blog/${post.id}`} className="bg-white border border-slate-200 hover:border-slate-400 rounded-sm overflow-hidden transition-all shadow-2xs group">
              <div className="aspect-video overflow-hidden bg-slate-100">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge-limited">{post.category}</span>
                  <span className="text-slate-400 text-[10px] font-medium">{post.readTime} min read</span>
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2 group-hover:text-[#C5A059] transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-4 font-medium">{post.excerpt}</p>
                <div className="flex items-center justify-between text-slate-500 text-[10px] font-medium">
                  <span>{post.author}</span>
                  <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- Blog Detail ---- */
export function BlogDetail() {
  const location = useLocation()
  const id = location.pathname.split('/').pop()
  const post = blogPosts.find(p => p.id === id)

  if (!post) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center"><h2 className="font-display text-3xl text-slate-900 font-bold mb-4">Post not found</h2><Link to="/blog" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden"><span className="relative z-10">Back to Blog</span></Link></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-8 flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight size={10} />
          <Link to="/blog" className="hover:text-slate-900">Blog</Link>
          <ChevronRight size={10} />
          <span className="text-slate-900 font-semibold">{post.category}</span>
        </div>
        <span className="badge-limited mb-4 inline-block">{post.category}</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6">{post.title}</h1>
        <div className="flex items-center gap-4 text-slate-500 text-xs mb-8 font-medium">
          <span>{post.author}</span>
          <span>·</span>
          <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span>·</span>
          <span>{post.readTime} min read</span>
        </div>
        <div className="aspect-video rounded-sm overflow-hidden mb-12 border border-slate-200">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
        <div className="prose text-slate-600 text-sm leading-loose space-y-5 font-medium">
          <p className="text-lg text-slate-900 font-semibold">{post.excerpt}</p>
          <p>{post.content}</p>
          <p>The complexity of haute horlogerie lies not just in the mechanics, but in the philosophy — the unwavering belief that the measurement of time deserves objects of permanent beauty. These watches exist outside of fashion cycles, outside of planned obsolescence, and outside of the disposable culture that defines most consumer goods.</p>
          <p>When you wear a great mechanical watch, you participate in a tradition that stretches back three centuries. The watchmakers who built the first lever escapements in 18th-century London could not have imagined the world we live in — but their fundamental mechanical insights are alive in every watch we sell today.</p>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200">
          <Link to="/blog" className="text-slate-900 font-bold text-xs hover:underline">← Back to Journal</Link>
        </div>
      </div>
    </div>
  )
}

/* ---- FAQ ---- */
export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)
  const categories = [...new Set(faqs.map(f => f.category))]

  return (
    <div className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Support</p>
          <h1 className="font-display text-5xl font-bold text-slate-900 mb-4">Frequently Asked</h1>
          <p className="text-slate-600 text-sm max-w-md mx-auto font-medium">Everything you need to know about our timepieces, service, and policies.</p>
        </div>
        {categories.map(cat => (
          <div key={cat} className="mb-10">
            <h2 className="section-tag mb-5">{cat}</h2>
            <div className="space-y-3">
              {faqs.filter(f => f.category === cat).map(faq => (
                <div key={faq.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-2xs">
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="text-slate-900 text-sm font-bold">{faq.question}</span>
                    <ChevronDown size={15} className={`text-slate-900 shrink-0 ml-4 transition-transform ${openId === faq.id ? 'rotate-180' : ''}`} />
                  </button>
                  {openId === faq.id && (
                    <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4 font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---- Contact ---- */
export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Get in Touch</p>
          <h1 className="font-display text-5xl font-bold text-slate-900">Contact Us</h1>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-10">
              {[
                { icon: Phone, title: 'Phone', info: '+41 22 000 1899', sub: 'Mon–Sat, 9am–7pm CET' },
                { icon: Mail, title: 'Email', info: 'concierge@auros.com', sub: 'Response within 4 hours' },
                { icon: MapPin, title: 'Boutique', info: '12 Rue du Rhône, Geneva', sub: 'By appointment preferred' },
                { icon: Clock, title: 'Hours', info: 'Mon–Sat: 10am–7pm', sub: 'Sunday: 12pm–5pm' },
              ].map(c => (
                <div key={c.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-slate-300 rounded-sm flex items-center justify-center shrink-0 bg-slate-50">
                    <c.icon size={16} className="text-slate-900" />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{c.title}</p>
                    <p className="text-slate-900 font-semibold text-sm">{c.info}</p>
                    <p className="text-slate-500 text-xs font-medium">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-sm p-8 shadow-2xs">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 border border-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-900 font-bold text-xl">✓</div>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">Message Sent</h3>
                <p className="text-slate-600 text-sm font-medium">Our concierge team will respond within 4 hours.</p>
              </div>
            ) : (
              <form onSubmit={handle} className="flex flex-col gap-5">
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">Send a Message</h3>
                {(['name', 'email', 'subject'] as const).map(field => (
                  <div key={field}>
                    <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold capitalize">{field}</label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      value={form[field]}
                      onChange={e => setForm({ ...form, [field]: e.target.value })}
                      required
                      className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    required
                    className="w-full px-4 py-3 text-sm rounded-sm resize-none bg-slate-50 border border-slate-200 text-slate-900"
                  />
                </div>
                <button type="submit" className="btn-gold relative w-full py-4 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden">
                  <Send size={13} className="relative z-10" />
                  <span className="relative z-10">Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Generic Policy page ---- */
function PolicyPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-tag mb-3">Legal</p>
          <h1 className="font-display text-5xl font-bold text-slate-900">{title}</h1>
          <p className="text-slate-400 text-xs mt-3 font-medium">Last updated: August 1, 2026</p>
        </div>
        <div className="space-y-8">
          {sections.map(s => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-bold text-slate-900 mb-3">{s.heading}</h2>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PrivacyPolicy() {
  return <PolicyPage title="Privacy Policy" sections={[
    { heading: 'Information We Collect', body: 'We collect information you provide when creating an account, placing an order, or contacting us. This includes name, email, shipping address, and phone number. We do not store payment information as we operate exclusively on Cash on Delivery.' },
    { heading: 'How We Use Your Information', body: 'Your information is used to process orders, provide customer support, send order confirmations, and improve our services. We will not sell your personal data to third parties under any circumstances.' },
    { heading: 'Data Security', body: 'All customer data is encrypted using industry-standard SSL/TLS protocols. Access to customer data is restricted to authorized Auros personnel only.' },
    { heading: 'Cookies', body: 'We use cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. You may disable cookies in your browser settings, though this may affect site functionality.' },
    { heading: 'Your Rights', body: 'You have the right to access, correct, or delete your personal data at any time. Contact privacy@auros.com for any data-related requests.' },
  ]} />
}

export function Terms() {
  return <PolicyPage title="Terms & Conditions" sections={[
    { heading: 'Acceptance of Terms', body: 'By using the Auros website and services, you agree to these Terms and Conditions in full. If you disagree with any part, you must not use our services.' },
    { heading: 'Product Authenticity', body: 'All watches sold by Auros are 100% authentic, sourced from authorized channels. We guarantee the authenticity of every timepiece with certificates and original documentation.' },
    { heading: 'Pricing', body: 'Prices are displayed in USD and are subject to change without notice. The price applicable to your order is the price shown at the time of purchase.' },
    { heading: 'Intellectual Property', body: 'All content on the Auros website, including images, text, and design, is the intellectual property of Auros and may not be reproduced without written permission.' },
    { heading: 'Limitation of Liability', body: 'Auros liability is limited to the purchase price of any item. We are not liable for indirect, consequential, or punitive damages arising from use of our services.' },
  ]} />
}

export function RefundPolicy() {
  return <PolicyPage title="Refund Policy" sections={[
    { heading: '30-Day Returns', body: 'We offer a 30-day no-questions-asked return policy. Watches must be returned in unworn condition in original packaging with all documentation.' },
    { heading: 'Return Process', body: 'To initiate a return, contact concierge@auros.com with your order ID. We will arrange for insured collection at no cost to you.' },
    { heading: 'Refund Timeline', body: 'Refunds are processed within 3–5 business days of receiving the returned item. The refund will be issued via the original payment method.' },
    { heading: 'Non-Returnable Items', body: 'Custom-engraved items and timepieces showing signs of wear or modification cannot be returned.' },
  ]} />
}

export function ShippingPolicy() {
  return <PolicyPage title="Shipping Policy" sections={[
    { heading: 'Shipping Methods', body: 'Standard Delivery (3–5 business days): Free on orders over $500, otherwise $25. Express Delivery (1–2 business days): $75 flat rate. All shipments are fully insured.' },
    { heading: 'Packaging', body: 'Every watch is shipped in a signature Auros outer box with discreet labeling. The watch box, documents, and accessories are packed securely inside.' },
    { heading: 'International Shipping', body: 'We ship to 90+ countries. International delivery takes 7–14 business days. Import duties and customs fees are the responsibility of the recipient.' },
    { heading: 'Tracking', body: 'A tracking number is provided via SMS and email once your order is dispatched. Track real-time status on our Track Order page.' },
  ]} />
}

export function Warranty() {
  return <PolicyPage title="Warranty" sections={[
    { heading: 'Standard Warranty', body: 'All watches carry a minimum 2-year manufacturer warranty covering defects in materials and workmanship. The warranty period begins from the date of delivery.' },
    { heading: 'What Is Covered', body: 'Manufacturing defects, movement malfunction, and case or bracelet defects arising from normal use are covered. Coverage includes repair or replacement at our discretion.' },
    { heading: 'What Is Not Covered', body: 'Water damage beyond stated resistance rating, damage from accidents, unauthorized servicing, normal wear (crystal scratches, bracelet wear), and battery replacement are not covered.' },
    { heading: 'Extended Warranty', body: 'Our Horological Protection Plan extends coverage to 5 years and includes one complimentary full service. Contact our concierge team to add this to your purchase.' },
  ]} />
}

export function CareGuide() {
  return <PolicyPage title="Care Guide" sections={[
    { heading: 'Daily Care', body: 'Wipe your watch with a soft lint-free cloth daily to remove perspiration, dust, and fingerprints. For water-resistant watches, rinse with fresh water after saltwater exposure.' },
    { heading: 'Magnetic Fields', body: 'Keep your watch away from strong magnetic fields (speakers, MRI machines, security wands) as they can affect mechanical movement accuracy.' },
    { heading: 'Temperature', body: 'Avoid extreme temperatures. Prolonged exposure to temperatures below -10°C or above 60°C can damage the movement and lubricants.' },
    { heading: 'Servicing', body: 'Mechanical watches should be professionally serviced every 3–5 years. This includes cleaning, lubrication, and seal replacement. Contact us for authorized service recommendations.' },
    { heading: 'Storage', body: 'When not wearing your watch, store it in its original box or a watch case away from direct sunlight. Automatic watches benefit from a watch winder if not worn regularly.' },
  ]} />
}

/* ---- Store Locator ---- */
export function StoreLocator() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="section-tag mb-3">Visit Us</p>
          <h1 className="font-display text-5xl font-bold text-slate-900">Store Locations</h1>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { city: 'Geneva', address: '12 Rue du Rhône, 1204 Geneva', phone: '+41 22 000 1899', hours: 'Mon–Sat: 10–19, Sun: 12–17' },
            { city: 'Dubai', address: 'Level 1, Dubai Mall, Downtown Dubai', phone: '+971 4 000 1899', hours: 'Daily: 10–22' },
            { city: 'London', address: '24 Old Bond Street, Mayfair, W1S', phone: '+44 20 0000 1899', hours: 'Mon–Sat: 10–18' },
            { city: 'Singapore', address: '2 Orchard Turn, ION Orchard, #01-K2', phone: '+65 6000 1899', hours: 'Daily: 10–21' },
            { city: 'New York', address: '730 Fifth Avenue, New York, NY', phone: '+1 212 000 1899', hours: 'Mon–Sat: 10–18, Sun: 12–17' },
            { city: 'Tokyo', address: '4-chome Ginza, Chuo City, Tokyo', phone: '+81 3 0000 1899', hours: 'Daily: 11–20' },
          ].map(store => (
            <div key={store.city} className="bg-white border border-slate-200 hover:border-slate-400 rounded-sm p-7 transition-all shadow-2xs">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-4">{store.city}</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin size={13} className="text-slate-900 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-xs font-medium">{store.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-slate-900 shrink-0" />
                  <span className="text-slate-600 text-xs font-medium">{store.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-slate-900 shrink-0" />
                  <span className="text-slate-600 text-xs font-medium">{store.hours}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- 404 ---- */
export function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-display text-8xl font-bold text-slate-900 mb-4">404</p>
        <h1 className="font-display text-4xl font-bold text-slate-900 mb-4">Page Not Found</h1>
        <p className="text-slate-600 text-sm mb-10 max-w-sm mx-auto font-medium">Like a lost second hand, this page seems to have stopped. Let's get you back on time.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/" className="btn-gold relative px-8 py-4 rounded-sm overflow-hidden flex items-center gap-2">
            <span className="relative z-10">Go Home</span>
          </Link>
          <Link to="/shop" className="btn-outline-gold px-8 py-4 rounded-sm flex items-center gap-2">
            Shop Watches
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ---- Admin ---- */
export function Admin() {
  const { orders, wishlist } = useApp()
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = ['dashboard', 'orders', 'products', 'customers', 'coupons']

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="section-tag mb-1">Admin Panel</p>
            <h1 className="font-display text-4xl font-bold text-slate-900">Dashboard</h1>
          </div>
          <span className="badge-new">Admin</span>
        </div>

        <div className="flex items-center gap-1 mb-8 border-b border-slate-200 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-3.5 text-xs tracking-widest uppercase font-semibold capitalize shrink-0 transition-all ${activeTab === t ? 'tab-active' : 'tab-inactive hover:text-slate-900'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Orders', value: orders.length, sub: 'All time', color: 'text-slate-900' },
                { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, sub: 'All time', color: 'text-emerald-600' },
                { label: 'Products', value: allProducts.length, sub: 'In catalog', color: 'text-slate-900' },
                { label: 'Wishlist Items', value: wishlist.length, sub: 'Saved by users', color: 'text-slate-900' },
              ].map(s => (
                <div key={s.label} className="bg-white border border-slate-200 rounded-sm p-6 shadow-2xs">
                  <p className={`font-display text-3xl font-bold ${s.color} mb-1`}>{s.value}</p>
                  <p className="text-slate-900 text-sm font-semibold">{s.label}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>
            <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-2xs">
              <h3 className="font-display text-lg font-bold text-slate-900 mb-5">Recent Orders</h3>
              {orders.length === 0 ? (
                <p className="text-slate-500 text-sm">No orders placed yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-200">
                        {['Order ID', 'Items', 'Total', 'Status', 'Tracking'].map(h => (
                          <th key={h} className="text-left text-slate-600 tracking-widest uppercase py-3 pr-6 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o.id} className="border-b border-slate-100">
                          <td className="py-3.5 pr-6 text-slate-900 font-bold">{o.id}</td>
                          <td className="py-3.5 pr-6 text-slate-600 font-medium">{o.items.length}</td>
                          <td className="py-3.5 pr-6 text-slate-900 font-bold">${o.total.toLocaleString()}</td>
                          <td className="py-3.5 pr-6"><span className="badge-new">{o.status}</span></td>
                          <td className="py-3.5 text-slate-500 font-mono">{o.trackingNumber}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'products' && (
          <div className="overflow-x-auto bg-white border border-slate-200 rounded-sm p-4 shadow-2xs">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200">
                  {['Product', 'Brand', 'Category', 'Price', 'Status', 'Rating'].map(h => (
                    <th key={h} className="text-left text-slate-600 tracking-widest uppercase py-3 pr-6 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allProducts.map(p => (
                  <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3.5 pr-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                          <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-slate-900 font-semibold">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-6 text-slate-600 font-medium">{p.brand}</td>
                    <td className="py-3.5 pr-6 text-slate-600 font-medium">{p.subcategory}</td>
                    <td className="py-3.5 pr-6 text-slate-900 font-bold">${p.price.toLocaleString()}</td>
                    <td className="py-3.5 pr-6">
                      {p.inStock ? <span className="text-emerald-600 font-bold">In Stock</span> : <span className="text-red-600 font-bold">Out</span>}
                    </td>
                    <td className="py-3.5 text-slate-600 font-medium">{p.rating} ★</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="text-center py-12 bg-white border border-slate-200 rounded-sm p-4 shadow-2xs">
            {orders.length === 0 ? (
              <p className="text-slate-500 text-sm font-medium">No orders to display.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-slate-200">
                      {['Order ID', 'Date', 'Customer', 'Items', 'Total', 'Status', 'Tracking'].map(h => (
                        <th key={h} className="text-left text-slate-600 tracking-widest uppercase py-3 pr-6 font-bold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id} className="border-b border-slate-100">
                        <td className="py-3.5 pr-6 text-slate-900 font-bold">{o.id}</td>
                        <td className="py-3.5 pr-6 text-slate-600">{new Date(o.date).toLocaleDateString()}</td>
                        <td className="py-3.5 pr-6 text-slate-900 font-semibold">{o.address.firstName} {o.address.lastName}</td>
                        <td className="py-3.5 pr-6 text-slate-600">{o.items.length}</td>
                        <td className="py-3.5 pr-6 text-slate-900 font-bold">${o.total.toLocaleString()}</td>
                        <td className="py-3.5 pr-6"><span className="badge-new">{o.status}</span></td>
                        <td className="py-3.5 text-slate-500 font-mono">{o.trackingNumber}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'coupons' && (
          <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-2xs">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-5">Active Coupons</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { code: 'LUXURY10', discount: '10%', uses: 124 },
                { code: 'GOLD15', discount: '15%', uses: 87 },
                { code: 'WELCOME20', discount: '20%', uses: 341 },
                { code: 'VIP25', discount: '25%', uses: 12 },
              ].map(c => (
                <div key={c.code} className="border border-slate-200 bg-slate-50 rounded-sm p-5">
                  <p className="font-display text-lg font-bold text-slate-900 mb-1">{c.code}</p>
                  <p className="text-slate-900 text-sm font-semibold">{c.discount} off</p>
                  <p className="text-slate-500 text-xs font-medium">{c.uses} uses</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-2xs">
            <p className="text-slate-600 text-sm font-medium">Customer data will appear here as users register and place orders.</p>
          </div>
        )}
      </div>
    </div>
  )
}
