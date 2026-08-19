import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { User, Package, Heart, MapPin, CreditCard, Bell, LogOut, Eye, EyeOff, ChevronRight, ShoppingBag } from 'lucide-react'
import { useApp } from '../context/AppContext'

/* ---- Login ---- */
export function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      login(email.split('@')[0], email)
      navigate('/account')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="section-tag mb-3">Welcome Back</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">Sign In</h1>
          <p className="text-slate-600 text-sm mt-2 font-medium">Access your Auros account</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-sm p-8 shadow-2xs">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
            </div>
            <div>
              <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Password</label>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required minLength={4} className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900 pr-10" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900">
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-slate-600 font-medium cursor-pointer">
                <input type="checkbox" className="checkbox-gold" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-slate-900 font-bold text-xs hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading} className="btn-gold relative w-full py-3.5 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden disabled:opacity-60">
              {loading ? (
                <span className="relative z-10 flex items-center gap-2">
                  <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </span>
              ) : <span className="relative z-10">Sign In</span>}
            </button>
          </form>
          <p className="text-center text-slate-600 text-xs mt-6 font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-slate-900 font-bold hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---- Register ---- */
export function Register() {
  const { register } = useApp()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      register(name, email)
      navigate('/account')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="section-tag mb-3">Join Auros</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">Create Account</h1>
          <p className="text-slate-600 text-sm mt-2 font-medium">Begin your horological journey</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-sm p-8 shadow-2xs">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
            </div>
            <div>
              <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
            </div>
            <div>
              <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters" required minLength={8} className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
            </div>
            <p className="text-slate-500 text-[10px]">By creating an account you agree to our <Link to="/terms" className="text-slate-900 font-bold hover:underline">Terms & Conditions</Link> and <Link to="/privacy-policy" className="text-slate-900 font-bold hover:underline">Privacy Policy</Link>.</p>
            <button type="submit" disabled={loading} className="btn-gold relative w-full py-3.5 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden disabled:opacity-60">
              {loading ? <span className="relative z-10 flex items-center gap-2"><span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating...</span> : <span className="relative z-10">Create Account</span>}
            </button>
          </form>
          <p className="text-center text-slate-600 text-xs mt-6 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-slate-900 font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---- Forgot Password ---- */
export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-bold text-slate-900 mb-2">Reset Password</h1>
          <p className="text-slate-600 text-sm font-medium">Enter your email to receive a reset link</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-sm p-8 shadow-2xs">
          {sent ? (
            <div className="text-center">
              <div className="w-14 h-14 border border-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-900 font-bold text-xl">✓</div>
              <p className="text-slate-900 font-bold mb-2">Check Your Email</p>
              <p className="text-slate-600 text-xs">If an account exists for {email}, you'll receive a reset link within 5 minutes.</p>
              <Link to="/login" className="text-slate-900 text-xs font-bold hover:underline mt-4 block">Back to Sign In</Link>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-5">
              <div>
                <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
              </div>
              <button type="submit" className="btn-gold relative w-full py-3.5 rounded-sm text-xs overflow-hidden">
                <span className="relative z-10">Send Reset Link</span>
              </button>
              <Link to="/login" className="text-center text-slate-500 text-xs hover:text-slate-900 font-semibold transition-colors">Back to Sign In</Link>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---- Account Dashboard ---- */
const navItems = [
  { href: '/account', icon: User, label: 'Dashboard' },
  { href: '/account/orders', icon: Package, label: 'Orders' },
  { href: '/wishlist', icon: Heart, label: 'Wishlist' },
  { href: '/account/addresses', icon: MapPin, label: 'Addresses' },
  { href: '/account/payment', icon: CreditCard, label: 'Payment Methods' },
  { href: '/account/notifications', icon: Bell, label: 'Notifications' },
  { href: '/account/profile', icon: User, label: 'Profile' },
]

function AccountLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="font-display text-3xl text-slate-900 font-bold mb-4">Please sign in</h2>
          <Link to="/login" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden"><span className="relative z-10">Sign In</span></Link>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <p className="section-tag mb-2">My Account</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">{title}</h1>
        </div>
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-sm overflow-hidden sticky top-28 shadow-2xs">
              <div className="p-5 border-b border-slate-100">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-lg mb-3">
                  {user.name[0].toUpperCase()}
                </div>
                <p className="text-slate-900 font-bold text-sm">{user.name}</p>
                <p className="text-slate-500 text-xs font-medium">{user.email}</p>
              </div>
              <nav className="p-2">
                {navItems.map(item => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold transition-all ${
                      location.pathname === item.href
                        ? 'bg-slate-100 text-slate-900 border-r-2 border-slate-900'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon size={14} />
                    {item.label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 transition-all w-full mt-1"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function AccountDashboard() {
  const { orders, wishlist, cart } = useApp()
  return (
    <AccountLayout title="Dashboard">
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: orders.length, icon: Package, href: '/account/orders' },
          { label: 'Wishlist Items', value: wishlist.length, icon: Heart, href: '/wishlist' },
          { label: 'Cart Items', value: cart.length, icon: ShoppingBag, href: '/cart' },
        ].map(s => (
          <Link key={s.label} to={s.href} className="bg-white border border-slate-200 hover:border-slate-400 rounded-sm p-6 transition-all shadow-2xs group">
            <s.icon size={20} className="text-slate-900 mb-3" />
            <p className="font-display text-3xl font-bold text-slate-900 mb-1">{s.value}</p>
            <p className="text-slate-500 text-xs font-medium">{s.label}</p>
          </Link>
        ))}
      </div>
      {orders.length > 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg font-bold text-slate-900">Recent Orders</h3>
            <Link to="/account/orders" className="text-slate-900 text-xs font-bold hover:underline">View all →</Link>
          </div>
          {orders.slice(0, 3).map(o => (
            <div key={o.id} className="flex items-center gap-4 py-4 border-b border-slate-100 last:border-0">
              <div className="w-12 h-12 bg-slate-100 rounded-sm overflow-hidden shrink-0 border border-slate-200">
                <img src={o.items[0].product.images[0]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-slate-900 text-sm font-semibold">{o.id}</p>
                <p className="text-slate-500 text-xs">{o.items.length} item(s) · ${o.total.toLocaleString()}</p>
              </div>
              <span className="badge-new text-xs">{o.status}</span>
              <ChevronRight size={14} className="text-slate-400" />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-sm p-12 text-center shadow-2xs">
          <Package size={40} className="text-slate-300 mx-auto mb-4" />
          <p className="text-slate-900 font-bold mb-2">No orders yet</p>
          <p className="text-slate-500 text-xs mb-6">Explore our collection and place your first order.</p>
          <Link to="/shop" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden inline-block">
            <span className="relative z-10">Shop Now</span>
          </Link>
        </div>
      )}
    </AccountLayout>
  )
}

export function AccountOrders() {
  const { orders } = useApp()
  return (
    <AccountLayout title="My Orders">
      {orders.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm p-12 text-center shadow-2xs">
          <Package size={40} className="text-slate-300 mx-auto mb-4" />
          <p className="text-slate-900 font-bold mb-2">No orders yet</p>
          <Link to="/shop" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden inline-block mt-4">
            <span className="relative z-10">Shop Now</span>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-2xs">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                <div>
                  <p className="text-slate-900 font-bold text-sm">{order.id}</p>
                  <p className="text-slate-500 text-xs">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="badge-new">{order.status}</span>
                  <span className="text-slate-900 font-bold">${order.total.toLocaleString()}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-3 mb-4">
                  {order.items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-slate-900 text-xs font-semibold">{item.product.name}</p>
                        <p className="text-slate-500 text-[10px]">×{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    to="/track-order"
                    state={{ tracking: order.trackingNumber }}
                    className="btn-outline-gold px-4 py-2 rounded-sm text-xs flex items-center gap-1.5"
                  >
                    <Package size={12} /> Track Order
                  </Link>
                  <span className="text-slate-500 text-xs font-mono">#{order.trackingNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountLayout>
  )
}

export function AccountProfile() {
  const { user } = useApp()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)

  return (
    <AccountLayout title="Profile">
      <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
        <h3 className="font-display text-xl font-bold text-slate-900 mb-7">Personal Information</h3>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
          </div>
          <div>
            <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
          </div>
          <div>
            <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Phone</label>
            <input placeholder="+1 000 000 0000" className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
          </div>
          <div>
            <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-2 font-bold">Date of Birth</label>
            <input type="date" className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900" />
          </div>
        </div>
        <button
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000) }}
          className="btn-gold relative mt-7 px-8 py-3.5 rounded-sm text-xs overflow-hidden"
        >
          <span className="relative z-10">{saved ? '✓ Saved' : 'Save Changes'}</span>
        </button>
      </div>
    </AccountLayout>
  )
}

export function AccountAddresses() {
  return (
    <AccountLayout title="Addresses">
      <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
        <p className="text-slate-600 text-sm font-medium">No saved addresses. Add one during checkout.</p>
        <Link to="/checkout" className="btn-gold relative inline-flex mt-5 px-6 py-3 rounded-sm text-xs overflow-hidden">
          <span className="relative z-10">Go to Checkout</span>
        </Link>
      </div>
    </AccountLayout>
  )
}

export function AccountPayment() {
  return (
    <AccountLayout title="Payment Methods">
      <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
        <div className="flex items-center gap-3 p-5 border border-slate-200 bg-slate-50 rounded-sm">
          <div className="w-10 h-10 bg-slate-900 rounded-sm flex items-center justify-center text-white font-bold text-lg">💰</div>
          <div>
            <p className="text-slate-900 font-bold text-sm">Cash on Delivery</p>
            <p className="text-slate-600 text-xs font-medium">Our only accepted payment method — pay when your watch arrives.</p>
          </div>
          <span className="ml-auto badge-new">Active</span>
        </div>
      </div>
    </AccountLayout>
  )
}

export function AccountNotifications() {
  const [prefs, setPrefs] = useState({ orderUpdates: true, newArrivals: true, promotions: false, newsletter: true })
  return (
    <AccountLayout title="Notifications">
      <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
        <h3 className="font-display text-xl font-bold text-slate-900 mb-7">Notification Preferences</h3>
        <div className="space-y-5">
          {(Object.keys(prefs) as (keyof typeof prefs)[]).map(key => (
            <div key={key} className="flex items-center justify-between py-4 border-b border-slate-100">
              <div>
                <p className="text-slate-900 text-sm font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                <p className="text-slate-500 text-xs">Receive {key.toLowerCase().replace(/([A-Z])/g, ' $1')} via email</p>
              </div>
              <button
                onClick={() => setPrefs({ ...prefs, [key]: !prefs[key] })}
                className={`w-11 h-6 rounded-full transition-all ${prefs[key] ? 'bg-slate-900' : 'bg-slate-200'}`}
              >
                <span className={`block w-5 h-5 rounded-full bg-white transition-transform mx-0.5 ${prefs[key] ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AccountLayout>
  )
}
