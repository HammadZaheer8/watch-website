import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import {
  Login, Register, ForgotPassword,
  AccountDashboard, AccountOrders, AccountProfile,
  AccountAddresses, AccountPayment, AccountNotifications,
} from './pages/Account'
import {
  Collections, Wishlist, Compare, Search, TrackOrder,
  About, Blog, BlogDetail, FAQ, Contact,
  PrivacyPolicy, Terms, RefundPolicy, ShippingPolicy,
  Warranty, CareGuide, StoreLocator, NotFound, Admin,
} from './pages/StaticPages'

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="flex flex-col min-h-screen bg-white">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Core */}
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/search" element={<Search />} />

              {/* Cart & Checkout */}
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />

              {/* Account */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/account" element={<AccountDashboard />} />
              <Route path="/account/orders" element={<AccountOrders />} />
              <Route path="/account/profile" element={<AccountProfile />} />
              <Route path="/account/addresses" element={<AccountAddresses />} />
              <Route path="/account/payment" element={<AccountPayment />} />
              <Route path="/account/notifications" element={<AccountNotifications />} />

              {/* Shopping features */}
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/track-order" element={<TrackOrder />} />

              {/* Content */}
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/store-locator" element={<StoreLocator />} />

              {/* Policies */}
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/warranty" element={<Warranty />} />
              <Route path="/care-guide" element={<CareGuide />} />

              {/* Admin */}
              <Route path="/admin" element={<Admin />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AppProvider>
    </BrowserRouter>
  )
}
