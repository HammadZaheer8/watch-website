import { useLocation, Link } from 'react-router-dom'
import { CheckCircle, Package, MapPin, Phone, ArrowRight } from 'lucide-react'
import type { Order } from '../context/AppContext'

export default function OrderSuccess() {
  const location = useLocation()
  const order: Order | undefined = location.state?.order

  if (!order) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="font-display text-3xl text-slate-900 font-bold mb-4">No order found</h2>
          <Link to="/shop" className="btn-gold relative px-6 py-3 rounded-sm overflow-hidden">
            <span className="relative z-10">Go Shopping</span>
          </Link>
        </div>
      </div>
    )
  }

  const deliveryDate = new Date(order.date)
  deliveryDate.setDate(deliveryDate.getDate() + (order.shippingMethod.includes('Express') ? 2 : 5))

  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-6">
        {/* Success header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 border-2 border-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 float-anim bg-slate-50">
            <CheckCircle size={36} className="text-slate-900" />
          </div>
          <p className="section-tag mb-3">Order Confirmed</p>
          <h1 className="font-display text-5xl font-bold text-slate-900 mb-4">Thank You!</h1>
          <p className="text-slate-600 text-lg font-medium">Your timepiece is being prepared for dispatch.</p>
        </div>

        {/* Order details card */}
        <div className="bg-white border border-slate-200 rounded-sm overflow-hidden mb-6 shadow-2xs">
          <div className="bg-slate-50 border-b border-slate-200 px-7 py-5 flex items-center justify-between">
            <div>
              <p className="text-slate-900 text-xs font-bold tracking-widest uppercase mb-1">Order ID</p>
              <p className="font-display text-xl font-bold text-slate-900">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-xs mb-1 font-medium">{new Date(order.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <span className="badge-new">{order.status}</span>
            </div>
          </div>

          <div className="p-7">
            {/* Tracking */}
            <div className="bg-slate-50 border border-slate-200 rounded-sm p-5 mb-7">
              <div className="flex items-center justify-between mb-3">
                <p className="text-slate-900 text-xs font-bold tracking-wider uppercase">Tracking Number</p>
                <Link to="/track-order" state={{ tracking: order.trackingNumber }} className="text-xs text-slate-900 font-bold hover:underline">Track Now →</Link>
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 tracking-wider">{order.trackingNumber}</p>
              <p className="text-slate-600 text-xs mt-2 font-medium">Estimated delivery: {deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Timeline */}
            <div className="mb-7">
              <p className="text-slate-600 text-xs tracking-widest uppercase mb-4 font-bold">Order Progress</p>
              <div className="flex items-start gap-0">
                {['Confirmed', 'Processing', 'Dispatched', 'Delivered'].map((status, i, arr) => {
                  const statuses = ['Confirmed', 'Processing', 'Dispatched', 'Delivered']
                  const current = statuses.indexOf(order.status)
                  const done = i <= current
                  return (
                    <div key={status} className="flex-1 flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-[10px] font-bold ${done ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-200 text-slate-400 bg-slate-50'}`}>
                        {i + 1}
                      </div>
                      <div className="relative flex-1 w-full flex items-center">
                        {i < arr.length - 1 && (
                          <div className={`absolute left-1/2 top-0 w-full h-0.5 ${done ? 'bg-slate-900' : 'bg-slate-200'}`} />
                        )}
                      </div>
                      <p className={`text-[9px] tracking-wider uppercase mt-2 text-center font-bold ${done ? 'text-slate-900' : 'text-slate-400'}`}>{status}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Items */}
            <div className="mb-7">
              <p className="text-slate-600 text-xs tracking-widest uppercase mb-4 font-bold">Items Ordered</p>
              <div className="space-y-3">
                {order.items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4 border-b border-slate-100 pb-3">
                    <div className="w-14 h-14 shrink-0 rounded-sm overflow-hidden bg-slate-100 border border-slate-200">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 text-sm font-semibold">{item.product.name}</p>
                      <p className="text-slate-500 text-xs">{item.product.brand} · Qty: {item.quantity}</p>
                    </div>
                    <p className="text-slate-900 font-bold">${(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="border-t border-slate-200 pt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package size={15} className="text-slate-900" />
                <span className="text-slate-600 text-sm font-medium">Payment: Cash on Delivery</span>
              </div>
              <div className="text-right">
                <p className="text-slate-500 text-xs mb-0.5 font-medium">Order Total</p>
                <p className="font-display text-2xl font-bold text-slate-900">${order.total.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping address */}
        <div className="bg-white border border-slate-200 rounded-sm p-7 mb-6 shadow-2xs">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={15} className="text-slate-900" />
            <p className="text-slate-900 font-bold text-sm">Shipping Address</p>
          </div>
          <p className="text-slate-900 text-sm font-semibold">{order.address.firstName} {order.address.lastName}</p>
          <p className="text-slate-600 text-xs">{order.address.address}</p>
          <p className="text-slate-600 text-xs">{order.address.city}, {order.address.state} {order.address.zip}</p>
          <p className="text-slate-600 text-xs">{order.address.country}</p>
          <div className="flex items-center gap-1 mt-2">
            <Phone size={11} className="text-slate-400" />
            <span className="text-slate-600 text-xs font-medium">{order.address.phone}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid sm:grid-cols-3 gap-3">
          <Link
            to="/track-order"
            state={{ tracking: order.trackingNumber }}
            className="btn-gold relative py-3.5 rounded-sm text-xs flex items-center justify-center gap-2 overflow-hidden"
          >
            <span className="relative z-10">Track Order</span>
            <ArrowRight size={13} className="relative z-10" />
          </Link>
          <Link to="/account/orders" className="btn-outline-gold py-3.5 rounded-sm text-xs flex items-center justify-center gap-2">
            <Package size={13} />
            My Orders
          </Link>
          <Link to="/shop" className="border border-slate-200 text-slate-700 bg-white hover:border-slate-900 hover:text-slate-900 py-3.5 rounded-sm text-xs font-semibold flex items-center justify-center gap-2 transition-all">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
