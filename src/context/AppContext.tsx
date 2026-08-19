import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Product } from '../data'

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  date: string
  items: CartItem[]
  total: number
  status: 'Confirmed' | 'Processing' | 'Dispatched' | 'Delivered'
  trackingNumber: string
  address: ShippingAddress
  shippingMethod: string
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  country: string
}

interface AppContextType {
  cart: CartItem[]
  wishlist: Product[]
  compareList: Product[]
  orders: Order[]
  user: { name: string; email: string } | null
  coupon: string | null
  couponDiscount: number
  addToCart: (product: Product, qty?: number) => void
  removeFromCart: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void
  toggleWishlist: (product: Product) => void
  isWishlisted: (productId: string) => boolean
  addToCompare: (product: Product) => void
  removeFromCompare: (productId: string) => void
  isInCompare: (productId: string) => boolean
  cartTotal: number
  cartCount: number
  placeOrder: (address: ShippingAddress, shippingMethod: string) => Order
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void
  login: (name: string, email: string) => void
  logout: () => void
  register: (name: string, email: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

const COUPONS: Record<string, number> = {
  'LUXURY10': 10,
  'GOLD15': 15,
  'WELCOME20': 20,
  'VIP25': 25,
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [compareList, setCompareList] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [coupon, setCoupon] = useState<string | null>(null)
  const [couponDiscount, setCouponDiscount] = useState(0)

  const addToCart = useCallback((product: Product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        )
      }
      return [...prev, { product, quantity: qty }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId))
  }, [])

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.product.id !== productId))
      return
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id)
      if (exists) return prev.filter(p => p.id !== product.id)
      return [...prev, product]
    })
  }, [])

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some(p => p.id === productId),
    [wishlist]
  )

  const addToCompare = useCallback((product: Product) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) return prev
      if (prev.length >= 4) return [...prev.slice(1), product]
      return [...prev, product]
    })
  }, [])

  const removeFromCompare = useCallback((productId: string) => {
    setCompareList(prev => prev.filter(p => p.id !== productId))
  }, [])

  const isInCompare = useCallback(
    (productId: string) => compareList.some(p => p.id === productId),
    [compareList]
  )

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const placeOrder = useCallback(
    (address: ShippingAddress, shippingMethod: string): Order => {
      const order: Order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        date: new Date().toISOString(),
        items: [...cart],
        total: cartTotal,
        status: 'Confirmed',
        trackingNumber: `TRK${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        address,
        shippingMethod,
      }
      setOrders(prev => [order, ...prev])
      setCart([])
      setCoupon(null)
      setCouponDiscount(0)
      return order
    },
    [cart, cartTotal]
  )

  const applyCoupon = useCallback((code: string): boolean => {
    const discount = COUPONS[code.toUpperCase()]
    if (discount) {
      setCoupon(code.toUpperCase())
      setCouponDiscount(discount)
      return true
    }
    return false
  }, [])

  const removeCoupon = useCallback(() => {
    setCoupon(null)
    setCouponDiscount(0)
  }, [])

  const login = useCallback((name: string, email: string) => {
    setUser({ name, email })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const register = useCallback((name: string, email: string) => {
    setUser({ name, email })
  }, [])

  return (
    <AppContext.Provider
      value={{
        cart, wishlist, compareList, orders, user, coupon, couponDiscount,
        addToCart, removeFromCart, updateQty, clearCart,
        toggleWishlist, isWishlisted,
        addToCompare, removeFromCompare, isInCompare,
        cartTotal, cartCount,
        placeOrder, applyCoupon, removeCoupon,
        login, logout, register,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
