import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Grid, List, X, ChevronDown } from 'lucide-react'
import { allProducts } from '../data'
import type { Product } from '../data'
import ProductCard from '../components/ProductCard'
import { useApp } from '../context/AppContext'

const brands = ['Aurelian', 'Nautica Suisse', 'Maison Horlogère', 'Scuderia Tempo', 'Noir Atelier']
const movements = ['Swiss Automatic', 'Swiss Automatic GMT', 'Hand-Wound Skeleton', 'Flying Tourbillon', 'Swiss Quartz', 'Swiss Automatic Chrono']
const materials = ['18K Rose Gold', 'Stainless Steel', 'Grade 5 Titanium', 'Platinum 950', '18K Yellow Gold', 'Black DLC Steel', 'Carbon Fiber', '18K White Gold']
const straps = ['Leather', 'Steel Bracelet', 'Rubber', 'Alligator', 'NATO']

export default function Shop() {
  const [params] = useSearchParams()
  const [filterOpen, setFilterOpen] = useState(false)
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid')
  const [sort, setSort] = useState('popular')
  const [priceMin, setPriceMin] = useState(0)
  const [priceMax, setPriceMax] = useState(100000)
  const [selBrands, setSelBrands] = useState<string[]>([])
  const [selMovements, setSelMovements] = useState<string[]>([])
  const [selMaterials, setSelMaterials] = useState<string[]>([])
  const [selStraps, setSelStraps] = useState<string[]>([])
  const [selRating, setSelRating] = useState(0)
  const [page, setPage] = useState(1)
  const PER_PAGE = 12

  const toggle = (arr: string[], setArr: (v: string[]) => void, val: string) =>
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])

  const filtered = useMemo(() => {
    let list = [...allProducts]

    const filterParam = params.get('filter')
    const categoryParam = params.get('category')
    const subcatParam = params.get('subcategory')
    const brandParam = params.get('brand')
    const q = params.get('q')

    if (filterParam === 'new') list = list.filter(p => p.isNew)
    if (filterParam === 'bestseller') list = list.filter(p => p.isBestSeller)
    if (filterParam === 'limited') list = list.filter(p => p.isLimited)
    if (filterParam === 'sale') list = list.filter(p => !!p.discount)
    if (categoryParam) list = list.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase())
    if (subcatParam) list = list.filter(p => p.subcategory.toLowerCase() === subcatParam.toLowerCase())
    if (brandParam) list = list.filter(p => p.brand.toLowerCase().replace(/\s+/g, '-') === brandParam.toLowerCase())
    if (q) list = list.filter(p => `${p.name} ${p.brand} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q.toLowerCase()))

    if (selBrands.length) list = list.filter(p => selBrands.includes(p.brand))
    if (selMovements.length) list = list.filter(p => selMovements.some(m => p.movement.includes(m.split(' ')[0])))
    if (selMaterials.length) list = list.filter(p => selMaterials.some(m => p.caseMaterial.includes(m.split(' ')[0])))
    if (selStraps.length) list = list.filter(p => selStraps.some(s => p.strap.includes(s)))
    if (selRating) list = list.filter(p => p.rating >= selRating)

    list = list.filter(p => p.price >= priceMin && p.price <= priceMax)

    switch (sort) {
      case 'price-asc': return list.sort((a, b) => a.price - b.price)
      case 'price-desc': return list.sort((a, b) => b.price - a.price)
      case 'rating': return list.sort((a, b) => b.rating - a.rating)
      case 'newest': return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      case 'popular': return list.sort((a, b) => b.reviews - a.reviews)
      default: return list
    }
  }, [params, selBrands, selMovements, selMaterials, selStraps, selRating, priceMin, priceMax, sort])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const hasActiveFilters = selBrands.length || selMovements.length || selMaterials.length || selStraps.length || selRating || priceMin > 0 || priceMax < 100000

  const clearAll = () => {
    setSelBrands([]); setSelMovements([]); setSelMaterials([]); setSelStraps([]); setSelRating(0)
    setPriceMin(0); setPriceMax(100000); setPage(1)
  }

  const Sidebar = () => (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white border border-slate-200 p-5 rounded-sm sticky top-28 shadow-2xs">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-slate-900 font-bold text-sm tracking-wider">Filters</h3>
          {hasActiveFilters && (
            <button onClick={clearAll} className="text-slate-900 text-xs hover:underline flex items-center gap-1 font-medium">
              <X size={10} /> Clear all
            </button>
          )}
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <p className="sidebar-filter-title">Price Range</p>
          <div className="flex items-center gap-2 mb-3">
            <input
              type="number"
              value={priceMin}
              onChange={e => { setPriceMin(+e.target.value); setPage(1) }}
              className="w-full px-3 py-1.5 text-xs rounded-sm border border-slate-200 bg-slate-50 text-slate-900"
              placeholder="Min"
            />
            <span className="text-slate-400 text-xs">–</span>
            <input
              type="number"
              value={priceMax}
              onChange={e => { setPriceMax(+e.target.value); setPage(1) }}
              className="w-full px-3 py-1.5 text-xs rounded-sm border border-slate-200 bg-slate-50 text-slate-900"
              placeholder="Max"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {[['Under $5K', 0, 5000], ['$5K–$15K', 5000, 15000], ['$15K+', 15000, 100000]].map(([label, min, max]) => (
              <button
                key={label as string}
                onClick={() => { setPriceMin(min as number); setPriceMax(max as number); setPage(1) }}
                className={`text-[10px] px-2.5 py-1 border transition-all rounded-sm font-medium ${priceMin === min && priceMax === max ? 'border-slate-900 text-white bg-slate-900' : 'border-slate-200 text-slate-600 hover:border-slate-400 bg-slate-50'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Brands */}
        <FilterGroup title="Brand" options={brands} selected={selBrands} onToggle={v => { toggle(selBrands, setSelBrands, v); setPage(1) }} />

        {/* Rating */}
        <div className="mb-6">
          <p className="sidebar-filter-title">Min Rating</p>
          <div className="flex flex-col gap-1.5">
            {[4, 4.5, 4.8].map(r => (
              <label key={r} className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" className="checkbox-gold" checked={selRating === r} onChange={() => { setSelRating(r); setPage(1) }} />
                <span className="text-slate-600 text-xs group-hover:text-slate-900 transition-colors flex items-center gap-1">
                  {r}+ <span className="text-[#C5A059]">★</span>
                </span>
              </label>
            ))}
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" className="checkbox-gold" checked={selRating === 0} onChange={() => { setSelRating(0); setPage(1) }} />
              <span className="text-slate-600 text-xs group-hover:text-slate-900 transition-colors">All ratings</span>
            </label>
          </div>
        </div>

        {/* Movement */}
        <FilterGroup title="Movement" options={movements} selected={selMovements} onToggle={v => { toggle(selMovements, setSelMovements, v); setPage(1) }} />

        {/* Material */}
        <FilterGroup title="Case Material" options={materials} selected={selMaterials} onToggle={v => { toggle(selMaterials, setSelMaterials, v); setPage(1) }} />

        {/* Strap */}
        <FilterGroup title="Strap" options={straps} selected={selStraps} onToggle={v => { toggle(selStraps, setSelStraps, v); setPage(1) }} />
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <p className="section-tag mb-2">Collection</p>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900">
                {params.get('filter') === 'new' ? 'New Arrivals'
                  : params.get('filter') === 'bestseller' ? 'Best Sellers'
                  : params.get('filter') === 'limited' ? 'Limited Editions'
                  : params.get('filter') === 'sale' ? 'Deals & Offers'
                  : params.get('category') ? `${params.get('category')} Watches`
                  : params.get('subcategory') ? `${params.get('subcategory')} Watches`
                  : params.get('q') ? `Results for "${params.get('q')}"`
                  : 'All Watches'}
              </h1>
              <p className="text-slate-500 text-sm mt-1 font-medium">{filtered.length} timepieces found</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Sort */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={e => { setSort(e.target.value); setPage(1) }}
                  className="appearance-none px-4 py-2.5 pr-8 text-xs rounded-sm bg-white border border-slate-200 text-slate-700 font-medium cursor-pointer focus:border-slate-900"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>

              {/* View toggle */}
              <div className="flex border border-slate-200 rounded-sm overflow-hidden bg-white">
                <button
                  onClick={() => setGridView('grid')}
                  className={`p-2.5 transition-all ${gridView === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900 bg-white'}`}
                >
                  <Grid size={14} />
                </button>
                <button
                  onClick={() => setGridView('list')}
                  className={`p-2.5 transition-all ${gridView === 'list' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900 bg-white'}`}
                >
                  <List size={14} />
                </button>
              </div>

              {/* Mobile filter */}
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="lg:hidden btn-outline-gold px-3 py-2.5 rounded-sm flex items-center gap-1.5 text-xs"
              >
                <SlidersHorizontal size={13} /> Filters
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>

          {/* Mobile filter overlay */}
          {filterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setFilterOpen(false)} />
              <div className="relative ml-auto w-80 bg-white h-full overflow-y-auto p-5 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-slate-900 font-bold">Filters</h3>
                  <button onClick={() => setFilterOpen(false)} className="text-slate-500 hover:text-slate-900"><X size={18} /></button>
                </div>
                <Sidebar />
              </div>
            </div>
          )}

          {/* Products */}
          <div className="flex-1 min-w-0">
            {paginated.length === 0 ? (
              <div className="text-center py-24 bg-slate-50 rounded-sm border border-slate-200">
                <p className="font-display text-2xl text-slate-900 font-bold mb-3">No watches found</p>
                <p className="text-slate-500 text-sm mb-6">Try adjusting your filters or search query</p>
                <button onClick={clearAll} className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden">
                  <span className="relative z-10">Clear Filters</span>
                </button>
              </div>
            ) : (
              <>
                <div className={gridView === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'flex flex-col gap-4'
                }>
                  {paginated.map(p =>
                    gridView === 'grid' ? (
                      <ProductCard key={p.id} product={p} />
                    ) : (
                      <ListItem key={p.id} product={p} />
                    )
                  )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-slate-200 text-slate-700 font-medium text-xs hover:border-slate-900 hover:text-slate-900 disabled:opacity-30 transition-all rounded-sm bg-white"
                    >
                      Previous
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-9 h-9 text-xs rounded-sm transition-all ${page === i + 1 ? 'bg-slate-900 text-white font-bold' : 'border border-slate-200 text-slate-700 bg-white hover:border-slate-900 hover:text-slate-900'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-slate-200 text-slate-700 font-medium text-xs hover:border-slate-900 hover:text-slate-900 disabled:opacity-30 transition-all rounded-sm bg-white"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterGroup({ title, options, selected, onToggle }: { title: string; options: string[]; selected: string[]; onToggle: (v: string) => void }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="mb-6">
      <button
        className="sidebar-filter-title w-full flex items-center justify-between"
        onClick={() => setOpen(!open)}
      >
        {title}
        <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="flex flex-col gap-1.5 mt-2">
          {options.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="checkbox-gold"
                checked={selected.includes(opt)}
                onChange={() => onToggle(opt)}
              />
              <span className="text-slate-600 text-xs group-hover:text-slate-900 transition-colors font-medium">{opt}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

function ListItem({ product: p }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useApp()
  return (
    <div className="product-card rounded-sm flex gap-4 p-4 bg-white border border-slate-200 shadow-2xs">
      <Link to={`/product/${p.id}`} className="shrink-0 w-32 h-32 overflow-hidden bg-slate-100 rounded-sm">
        <img src={p.images[0]} alt={p.name} className="product-card-img w-full h-full object-cover" />
      </Link>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] tracking-widest text-[#C5A059] uppercase font-bold mb-0.5">{p.brand}</p>
              <Link to={`/product/${p.id}`}>
                <h3 className="font-display text-lg font-semibold text-slate-900 hover:text-[#C5A059] transition-colors">{p.name}</h3>
              </Link>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">{p.shortDescription}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="price-tag">${p.price.toLocaleString()}</div>
              {p.originalPrice && <div className="price-original">${p.originalPrice.toLocaleString()}</div>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button onClick={() => addToCart(p)} className="btn-gold relative px-4 py-2 rounded-sm text-xs overflow-hidden">
            <span className="relative z-10">Add to Cart</span>
          </button>
          <button onClick={() => toggleWishlist(p)} className={`px-3 py-2 border rounded-sm text-xs transition-all ${isWishlisted(p.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-white hover:border-slate-900 hover:text-slate-900'}`}>
            ♥
          </button>
        </div>
      </div>
    </div>
  )
}
