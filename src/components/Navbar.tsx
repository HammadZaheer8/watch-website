import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingBag, Heart, Search, Menu, X, User, GitCompare, ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { cartCount, wishlist, compareList, user } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const [shopOpen, setShopOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQ.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQ.trim())}`)
      setSearchOpen(false)
      setSearchQ('')
    }
  }

  const navLinks = [
    { label: 'Collections', href: '/collections' },
    { label: 'Shop', href: '/shop', hasDropdown: true },
    { label: 'New Arrivals', href: '/shop?filter=new' },
    { label: 'Best Sellers', href: '/shop?filter=bestseller' },
    { label: 'About', href: '/about' },
  ]

  const shopDropdown = [
    { label: 'All Watches', href: '/shop' },
    { label: 'Luxury Watches', href: '/shop?category=luxury' },
    { label: 'Sports Watches', href: '/shop?category=sports' },
    { label: 'Chronograph', href: '/shop?subcategory=chronograph' },
    { label: 'Diver Watches', href: '/shop?subcategory=diver' },
    { label: 'Skeleton Watches', href: '/shop?subcategory=skeleton' },
    { label: 'Dress Watches', href: '/shop?subcategory=dress' },
    { label: 'GMT', href: '/shop?subcategory=gmt' },
    { label: 'Deals & Offers', href: '/shop?filter=sale' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0F172A]/98 backdrop-blur-md border-b border-slate-800 shadow-xl'
            : 'bg-[#0F172A] border-b border-slate-800'
        }`}
      >
        {/* Top bar */}
        <div className="bg-[#C5A059] hidden md:block">
          <div className="max-w-7xl mx-auto px-6 h-8 flex items-center justify-between">
            <p className="text-slate-950 text-[11px] font-bold tracking-widest uppercase">
              Free Express Delivery on Orders Over $500 · Cash on Delivery Available
            </p>
            <div className="flex items-center gap-6">
              <Link to="/track-order" className="text-slate-950 text-[11px] font-bold tracking-wider uppercase hover:opacity-80 transition-opacity">Track Order</Link>
              <Link to="/contact" className="text-slate-950 text-[11px] font-bold tracking-wider uppercase hover:opacity-80 transition-opacity">Contact</Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="h-20 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex flex-col items-start">
              <span className="font-display text-xl font-bold text-white tracking-wider leading-none">AUROS</span>
              <span className="text-[9px] tracking-[0.35em] text-[#C5A059] uppercase font-bold mt-0.5">Swiss Luxury</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                link.hasDropdown ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setShopOpen(true)}
                    onMouseLeave={() => setShopOpen(false)}
                  >
                    <button className={`nav-link flex items-center gap-1 ${location.pathname === link.href ? 'active' : ''}`}>
                      {link.label}
                      <ChevronDown size={12} className={`transition-transform ${shopOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {shopOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-[#0F172A] border border-slate-800 rounded-sm shadow-2xl py-2">
                        {shopDropdown.map(item => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="block px-5 py-2.5 text-xs tracking-widest uppercase text-slate-300 hover:text-white hover:bg-slate-800 transition-all font-medium"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`nav-link ${location.pathname === link.href ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-slate-300 hover:text-white transition-colors p-1"
                aria-label="Search"
              >
                <Search size={19} />
              </button>

              <Link to="/wishlist" className="relative text-slate-300 hover:text-white transition-colors p-1" aria-label="Wishlist">
                <Heart size={19} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C5A059] text-slate-950 text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link to="/compare" className="relative text-slate-300 hover:text-white transition-colors p-1 hidden md:block" aria-label="Compare">
                <GitCompare size={19} />
                {compareList.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C5A059] text-slate-950 text-[9px] font-bold rounded-full flex items-center justify-center">
                    {compareList.length}
                  </span>
                )}
              </Link>

              <Link to={user ? '/account' : '/login'} className="text-slate-300 hover:text-white transition-colors p-1" aria-label="Account">
                <User size={19} />
              </Link>

              <Link to="/cart" className="relative text-slate-300 hover:text-white transition-colors p-1" aria-label="Cart">
                <ShoppingBag size={19} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C5A059] text-slate-950 text-[9px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-slate-300 hover:text-white transition-colors p-1"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-slate-800 bg-[#0F172A]">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <form onSubmit={handleSearch} className="flex items-center gap-3">
                <Search size={16} className="text-[#C5A059] shrink-0" />
                <input
                  type="text"
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Search for watches, brands, collections..."
                  className="flex-1 bg-transparent border-none text-white placeholder-slate-400 text-sm py-2 focus:outline-none focus:ring-0"
                  autoFocus
                />
                <button type="submit" className="btn-gold px-5 py-2 text-xs rounded-sm">
                  Search
                </button>
                <button type="button" onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X size={16} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0F172A] border-t border-slate-800">
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-slate-200 hover:text-[#C5A059] text-xs tracking-widest uppercase font-semibold transition-colors py-2 border-b border-slate-800"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                {shopDropdown.slice(1).map(item => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-slate-400 hover:text-[#C5A059] text-xs tracking-wider uppercase transition-colors py-1 pl-3"
                  >
                    → {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
      <div className="h-20" />
    </>
  )
}
