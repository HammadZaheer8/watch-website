import { Link } from 'react-router-dom'
import { Link2, Share2, ExternalLink, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) { setSubscribed(true); setEmail('') }
  }

  const cols = [
    {
      title: 'Shop',
      links: [
        { label: 'All Watches', href: '/shop' },
        { label: 'Luxury Watches', href: '/shop?category=luxury' },
        { label: 'Sports Watches', href: '/shop?category=sports' },
        { label: 'Chronograph', href: '/shop?subcategory=chronograph' },
        { label: 'Diver Watches', href: '/shop?subcategory=diver' },
        { label: 'New Arrivals', href: '/shop?filter=new' },
        { label: 'Best Sellers', href: '/shop?filter=bestseller' },
        { label: 'Deals & Offers', href: '/shop?filter=sale' },
      ],
    },
    {
      title: 'Collections',
      links: [
        { label: 'Aurelian', href: '/shop?brand=aurelian' },
        { label: 'Nautica Suisse', href: '/shop?brand=nautica' },
        { label: 'Maison Horlogère', href: '/shop?brand=maison' },
        { label: 'Scuderia Tempo', href: '/shop?brand=scuderia' },
        { label: 'Noir Atelier', href: '/shop?brand=noir' },
        { label: 'Skeleton Watches', href: '/shop?subcategory=skeleton' },
        { label: 'Tourbillons', href: '/shop?subcategory=tourbillon' },
        { label: 'Limited Editions', href: '/shop?filter=limited' },
      ],
    },
    {
      title: 'Customer Care',
      links: [
        { label: 'Track Order', href: '/track-order' },
        { label: 'Returns & Refunds', href: '/refund-policy' },
        { label: 'Shipping Policy', href: '/shipping-policy' },
        { label: 'Warranty', href: '/warranty' },
        { label: 'Care Guide', href: '/care-guide' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Contact Us', href: '/contact' },
        { label: 'Store Locator', href: '/store-locator' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms' },
        { label: 'Wishlist', href: '/wishlist' },
        { label: 'Compare Watches', href: '/compare' },
        { label: 'Admin Panel', href: '/admin' },
        { label: '404 Test', href: '/404-test' },
      ],
    },
  ]

  return (
    <footer className="bg-[#0F172A] text-white border-t border-slate-800 mt-24">
      {/* Newsletter */}
      <div className="bg-[#090D16] border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="section-tag mb-3">Exclusive Access</p>
            <h3 className="font-display text-3xl font-bold text-white mb-2">Join the Inner Circle</h3>
            <p className="text-slate-300 text-sm max-w-sm font-medium">
              First access to new arrivals, private sales, and horological insights from our experts.
            </p>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-3 text-[#C5A059]">
              <div className="w-8 h-8 border border-[#C5A059] rounded-full flex items-center justify-center text-xs font-bold">✓</div>
              <p className="text-sm font-medium tracking-wider">Welcome to the circle</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-0 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full md:w-72 px-5 py-3.5 text-sm border border-slate-700 bg-[#1E293B] text-white placeholder-slate-400 focus:border-[#C5A059] focus:outline-none transition-colors"
              />
              <button type="submit" className="btn-gold px-6 py-3.5 flex items-center gap-2 text-xs shrink-0">
                <span>Subscribe</span>
                <ArrowRight size={14} className="relative z-10" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-display text-2xl font-bold text-white tracking-wider">AUROS</span>
              <div className="text-[8px] tracking-[0.35em] text-[#C5A059] uppercase font-bold mt-0.5">Swiss Luxury</div>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed mb-6 font-medium">
              Curating the world's finest timepieces since 1998. Authorized retailer of the most prestigious Swiss manufactures.
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-slate-300 text-xs">
                <Phone size={13} className="text-[#C5A059]" />
                <span>03149962033</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-xs">
                <Mail size={13} className="text-[#C5A059]" />
                <span className='text-[11px]'>hammadzaheer0314@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-xs">
                <MapPin size={13} className="text-[#C5A059]" />
                <span>Geneva, Switzerland</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[Link2, Share2, ExternalLink].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 border border-slate-700 rounded-sm flex items-center justify-center text-slate-300 hover:border-[#C5A059] hover:text-[#C5A059] transition-all bg-[#1E293B]"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {cols.map(col => (
            <div key={col.title}>
              <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-white mb-5">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-slate-300 hover:text-[#C5A059] text-xs font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs tracking-wider">
            © 2026 Auros Swiss Luxury. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-slate-400 hover:text-white text-xs transition-colors">Privacy</Link>
            <Link to="/terms" className="text-slate-400 hover:text-white text-xs transition-colors">Terms</Link>
            <Link to="/shipping-policy" className="text-slate-400 hover:text-white text-xs transition-colors">Shipping</Link>
            <Link to="/refund-policy" className="text-slate-400 hover:text-white text-xs transition-colors">Refunds</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">Accepted:</span>
            <span className="text-[#C5A059] text-xs font-semibold tracking-wider">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
