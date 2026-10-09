import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Tools from './pages/Tools';
import Products from './pages/Products';
import Games from './pages/Games';
import Guides from './pages/Guides';
import About from './pages/About';
import Contact from './pages/Contact';
import SubmitProduct from './pages/SubmitProduct';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Legal from './pages/Legal';

function NotFound() {
  return (
    <main style={{ paddingTop: 140, textAlign: 'center' }}>
      <h1 style={{ fontSize: 64, fontWeight: 900, color: 'var(--text-1)' }}>404</h1>
      <p style={{ color: 'var(--text-4)', marginTop: 12 }}>Page not found</p>
      <a href="/" className="btn btn-primary" style={{ display: 'inline-flex', marginTop: 28 }}>
        ← Go Home
      </a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Main Navigation Map */}
        <Route path="/"                   element={<Home />} />
        <Route path="/tools"              element={<Tools />} />
        <Route path="/ai-tools"           element={<Tools defaultCategory="AI Tools" />} />
        <Route path="/apps"               element={<Tools defaultCategory="Apps" />} />
        <Route path="/websites"           element={<Tools defaultCategory="Websites" />} />
        <Route path="/games"              element={<Games />} />
        <Route path="/digital-products"   element={<Products />} />
        <Route path="/products"           element={<Products />} />
        <Route path="/services"           element={<Tools defaultCategory="Services" />} />
        <Route path="/guides"             element={<Guides />} />
        <Route path="/blog"               element={<Guides />} />
        <Route path="/shop"               element={<Products />} />
        <Route path="/about"              element={<About />} />
        <Route path="/contact"            element={<Contact />} />
        <Route path="/submit-product"     element={<SubmitProduct />} />
        <Route path="/submit"             element={<SubmitProduct />} />
        <Route path="/login"              element={<Login />} />
        <Route path="/signup"             element={<Login />} />
        <Route path="/admin"              element={<Admin />} />
        <Route path="/dashboard"          element={<Admin />} />

        {/* Legal Pages */}
        <Route path="/privacy-policy"     element={<Legal />} />
        <Route path="/privacy"            element={<Legal />} />
        <Route path="/terms"              element={<Legal />} />
        <Route path="/terms-conditions"   element={<Legal />} />
        <Route path="/disclaimer"         element={<Legal />} />
        <Route path="/affiliate-disclosure" element={<Legal />} />
        <Route path="/refund-policy"      element={<Legal />} />

        {/* 404 Fallback */}
        <Route path="*"                   element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
