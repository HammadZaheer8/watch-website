import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, GitCompare, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'
import type { Product } from '../data'

interface Props {
  product: Product
  className?: string
}

export default function ProductCard({ product, className = '' }: Props) {
  const { addToCart, toggleWishlist, isWishlisted, addToCompare, isInCompare } = useApp()
  const wishlisted = isWishlisted(product.id)
  const inCompare = isInCompare(product.id)

  const formatPrice = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

  return (
    <div className={`product-card rounded-sm group ${className}`}>
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="product-card-img w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && <span className="badge-new">New</span>}
          {product.isLimited && <span className="badge-limited">Limited</span>}
          {product.discount && <span className="badge-sale">-{product.discount}%</span>}
          {product.isBestSeller && !product.isNew && !product.isLimited && (
            <span className="badge-new">Best Seller</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-8 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-8 h-8 flex items-center justify-center rounded-sm transition-all shadow-sm ${
              wishlisted
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900'
            }`}
            title="Add to Wishlist"
          >
            <Heart size={13} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={() => addToCompare(product)}
            className={`w-8 h-8 flex items-center justify-center rounded-sm transition-all shadow-sm ${
              inCompare
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900'
            }`}
            title="Compare"
          >
            <GitCompare size={13} />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="w-8 h-8 flex items-center justify-center rounded-sm bg-white border border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-all shadow-sm"
            title="Quick View"
          >
            <Eye size={13} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] tracking-widest text-[#C5A059] uppercase font-bold mb-1">{product.brand}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-[15px] font-semibold text-slate-900 mb-1 hover:text-[#C5A059] transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-slate-500 text-xs mb-3 leading-relaxed line-clamp-2">{product.shortDescription}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`text-xs ${i < Math.round(product.rating) ? 'star-filled' : 'star-empty'}`}>★</span>
            ))}
          </div>
          <span className="text-slate-500 text-[10px]">({product.reviews})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="price-tag">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original ml-2">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="btn-gold relative w-8 h-8 flex items-center justify-center rounded-sm shrink-0 overflow-hidden"
            title="Add to Cart"
          >
            <ShoppingBag size={13} className="relative z-10" />
          </button>
        </div>
      </div>
    </div>
  )
}
