import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Package, MapPin, Truck, CheckCircle } from 'lucide-react'
import { useApp, type ShippingAddress } from '../context/AppContext'

type Step = 'shipping' | 'delivery' | 'review'

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Standard Delivery', time: '3–5 business days', price: 25, freeOver: 500 },
  { id: 'express', label: 'Express Delivery', time: '1–2 business days', price: 75 },
]

export default function Checkout() {
  const { cart, cartTotal, couponDiscount, placeOrder, user } = useApp()
  const navigate = useNavigate()

  const [step, setStep] = useState<Step>('shipping')
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [submitting, setSubmitting] = useState(false)

  const [addr, setAddr] = useState<ShippingAddress>({
    firstName: user?.name?.split(' ')[0] ?? '',
    lastName: user?.name?.split(' ')[1] ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  })

  const [errors, setErrors] = useState<Partial<Record<keyof ShippingAddress, string>>>({})

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="font-display text-3xl text-slate-900 font-bold mb-4">Your cart is empty</h2>
          <Link to="/shop" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden">
            <span className="relative z-10">Continue Shopping</span>
          </Link>
        </div>
      </div>
    )
  }

  const selectedShipping = SHIPPING_OPTIONS.find(o => o.id === shippingMethod)!
  const shippingCost = shippingMethod === 'standard' && cartTotal >= 500 ? 0 : selectedShipping.price
  const discount = Math.round(cartTotal * (couponDiscount / 100))
  const total = cartTotal - discount + shippingCost

  const validate = () => {
    const e: Partial<Record<keyof ShippingAddress, string>> = {}
    if (!addr.firstName) e.firstName = 'Required'
    if (!addr.lastName) e.lastName = 'Required'
    if (!addr.email || !/\S+@\S+\.\S+/.test(addr.email)) e.email = 'Valid email required'
    if (!addr.phone) e.phone = 'Required'
    if (!addr.address) e.address = 'Required'
    if (!addr.city) e.city = 'Required'
    if (!addr.zip) e.zip = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      const order = placeOrder(addr, selectedShipping.label)
      navigate('/order-success', { state: { order } })
    }, 1500)
  }

  const steps: { key: Step; label: string; icon: typeof MapPin }[] = [
    { key: 'shipping', label: 'Shipping', icon: MapPin },
    { key: 'delivery', label: 'Delivery', icon: Truck },
    { key: 'review', label: 'Review', icon: CheckCircle },
  ]

  const stepIndex = steps.findIndex(s => s.key === step)

  const Field = ({ name, label, placeholder, half }: { name: keyof ShippingAddress; label: string; placeholder?: string; half?: boolean }) => (
    <div className={half ? 'col-span-1' : 'col-span-2'}>
      <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-1.5 font-bold">{label}</label>
      <input
        type="text"
        value={addr[name]}
        onChange={e => setAddr({ ...addr, [name]: e.target.value })}
        placeholder={placeholder}
        className={`w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900 ${errors[name] ? 'border-red-500' : ''}`}
      />
      {errors[name] && <p className="text-red-600 text-[10px] mt-1 font-semibold">{errors[name]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <p className="section-tag mb-2">Secure Checkout</p>
          <h1 className="font-display text-4xl font-bold text-slate-900">Complete Your Order</h1>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-12 max-w-lg">
          {steps.map((s, i) => (
            <div key={s.key} className="flex items-center flex-1">
              <div
                className={`flex flex-col items-center cursor-pointer ${i <= stepIndex ? '' : 'opacity-40'}`}
                onClick={() => i < stepIndex && setStep(s.key)}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  i < stepIndex ? 'bg-slate-900 border-slate-900 text-white' :
                  i === stepIndex ? 'border-slate-900 bg-white' : 'border-slate-200 bg-slate-50'
                }`}>
                  {i < stepIndex ? (
                    <CheckCircle size={16} className="text-white" />
                  ) : (
                    <s.icon size={16} className={i === stepIndex ? 'text-slate-900' : 'text-slate-400'} />
                  )}
                </div>
                <span className={`text-[10px] tracking-wider mt-1.5 font-semibold ${i === stepIndex ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-2 ${i < stepIndex ? 'bg-slate-900' : 'bg-slate-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-7 flex items-center gap-3">
                  <MapPin size={20} className="text-slate-900" />
                  Shipping Address
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Field name="firstName" label="First Name" half />
                  <Field name="lastName" label="Last Name" half />
                  <Field name="email" label="Email" />
                  <Field name="phone" label="Phone" />
                  <Field name="address" label="Street Address" />
                  <Field name="city" label="City" half />
                  <Field name="state" label="State / Province" half />
                  <Field name="zip" label="ZIP / Postal Code" half />
                  <div className="col-span-2">
                    <label className="text-slate-600 text-[10px] tracking-widest uppercase block mb-1.5 font-bold">Country</label>
                    <select
                      value={addr.country}
                      onChange={e => setAddr({ ...addr, country: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-sm bg-slate-50 border border-slate-200 text-slate-900"
                    >
                      {['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Switzerland', 'UAE', 'Singapore', 'Japan'].map(c => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => { if (validate()) setStep('delivery') }}
                  className="btn-gold relative w-full py-4 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden"
                >
                  <span className="relative z-10">Continue to Delivery</span>
                  <ChevronRight size={14} className="relative z-10" />
                </button>
              </div>
            )}

            {step === 'delivery' && (
              <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-7 flex items-center gap-3">
                  <Truck size={20} className="text-slate-900" />
                  Delivery Method
                </h2>
                <div className="flex flex-col gap-4 mb-8">
                  {SHIPPING_OPTIONS.map(opt => {
                    const cost = opt.id === 'standard' && cartTotal >= 500 ? 0 : opt.price
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between p-5 border rounded-sm cursor-pointer transition-all ${
                          shippingMethod === opt.id ? 'border-slate-900 bg-slate-50' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="radio"
                            className="checkbox-gold"
                            checked={shippingMethod === opt.id}
                            onChange={() => setShippingMethod(opt.id)}
                          />
                          <div>
                            <p className="text-slate-900 font-bold text-sm">{opt.label}</p>
                            <p className="text-slate-500 text-xs font-medium">{opt.time}</p>
                          </div>
                        </div>
                        <span className={`font-bold ${cost === 0 ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {cost === 0 ? 'Free' : `$${cost}`}
                        </span>
                      </label>
                    )
                  })}
                </div>

                {/* Payment */}
                <div className="border border-slate-200 bg-slate-50 rounded-sm p-5 mb-8">
                  <h3 className="text-slate-900 font-bold text-sm mb-1 flex items-center gap-2">
                    <Package size={15} className="text-slate-900" />
                    Payment Method
                  </h3>
                  <p className="text-slate-600 text-xs font-medium leading-relaxed">Cash on Delivery — pay when your watch arrives. No advance payment. Fully insured shipment.</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('shipping')} className="btn-outline-gold px-6 py-3 rounded-sm text-xs">Back</button>
                  <button onClick={() => setStep('review')} className="btn-gold relative flex-1 py-3 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden">
                    <span className="relative z-10">Review Order</span>
                    <ChevronRight size={14} className="relative z-10" />
                  </button>
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="bg-white border border-slate-200 rounded-sm p-7 shadow-2xs">
                <h2 className="font-display text-2xl font-bold text-slate-900 mb-7 flex items-center gap-3">
                  <CheckCircle size={20} className="text-slate-900" />
                  Review Order
                </h2>

                {/* Address */}
                <div className="border border-slate-200 rounded-sm p-4 mb-4 bg-slate-50">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-900 text-xs font-bold tracking-wider uppercase">Shipping To</p>
                    <button onClick={() => setStep('shipping')} className="text-slate-500 text-xs hover:text-slate-900 font-semibold transition-colors">Edit</button>
                  </div>
                  <p className="text-slate-900 text-sm font-semibold">{addr.firstName} {addr.lastName}</p>
                  <p className="text-slate-600 text-xs">{addr.address}, {addr.city}, {addr.state} {addr.zip}</p>
                  <p className="text-slate-600 text-xs">{addr.country}</p>
                  <p className="text-slate-600 text-xs">{addr.phone}</p>
                </div>

                {/* Delivery */}
                <div className="border border-slate-200 rounded-sm p-4 mb-6 bg-slate-50">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-900 text-xs font-bold tracking-wider uppercase">Delivery Method</p>
                    <button onClick={() => setStep('delivery')} className="text-slate-500 text-xs hover:text-slate-900 font-semibold transition-colors">Edit</button>
                  </div>
                  <p className="text-slate-900 text-sm font-semibold">{selectedShipping.label}</p>
                  <p className="text-slate-600 text-xs">{selectedShipping.time} · Cash on Delivery</p>
                </div>

                {/* Items */}
                <div className="space-y-3 mb-6">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-4 border-b border-slate-100 pb-3">
                      <div className="w-14 h-14 shrink-0 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-900 text-xs font-semibold">{item.product.name}</p>
                        <p className="text-slate-500 text-[10px] font-medium">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-slate-900 font-bold text-sm">${(item.product.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('delivery')} className="btn-outline-gold px-6 py-3 rounded-sm text-xs">Back</button>
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-gold relative flex-1 py-3 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Placing Order...
                      </span>
                    ) : (
                      <>
                        <span className="relative z-10">Place Order (COD)</span>
                        <CheckCircle size={14} className="relative z-10" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-white border border-slate-200 rounded-sm p-6 sticky top-28 shadow-2xs">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-5">Order Summary</h3>
              <div className="space-y-3 mb-5">
                {cart.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 shrink-0 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 text-xs font-medium">{item.product.name}</p>
                      <p className="text-slate-500 text-[10px]">×{item.quantity}</p>
                    </div>
                    <p className="text-slate-900 text-xs font-semibold">${(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="divider-gold mb-5" />

              <div className="space-y-2.5 text-sm mb-5 font-medium">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-slate-900 font-bold">${cartTotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-emerald-600 font-semibold">Discount</span>
                    <span className="text-emerald-600 font-semibold">-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-600">Shipping</span>
                  <span className={shippingCost === 0 ? 'text-emerald-600 font-semibold' : 'text-slate-900 font-bold'}>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
                </div>
              </div>

              <div className="divider-gold mb-5" />

              <div className="flex justify-between items-center mb-5">
                <span className="font-display text-lg font-bold text-slate-900">Total</span>
                <span className="font-display text-2xl font-bold text-slate-900">${total.toLocaleString()}</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-sm p-4">
                <p className="text-slate-900 text-xs font-bold mb-1">💰 Cash on Delivery</p>
                <p className="text-slate-600 text-[11px] font-medium">Pay at your door. No card details needed.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
