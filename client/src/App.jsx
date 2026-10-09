import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Home     from './pages/Home';
import Tools    from './pages/Tools';
import Products from './pages/Products';
import Games    from './pages/Games';
import Guides   from './pages/Guides';
import About    from './pages/About';
import Contact  from './pages/Contact';

import SubmitProduct from './pages/SubmitProduct';
import Login from './pages/Login';

function NotFound() {
  return (
    <main style={{ paddingTop: 140, textAlign: 'center' }}>
      <h1 style={{ fontSize: 64, fontWeight: 900, color: 'var(--text-1)' }}>404</h1>
      <p style={{ color: 'var(--text-4)', marginTop: 12 }}>Page not found</p>
      <a href="/" className="btn btn-primary" style={{ display: 'inline-flex', marginTop: 28 }}>← Go Home</a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"               element={<Home />}          />
        <Route path="/tools"          element={<Tools />}         />
        <Route path="/products"       element={<Products />}      />
        <Route path="/games"          element={<Games />}         />
        <Route path="/guides"         element={<Guides />}        />
        <Route path="/about"          element={<About />}         />
        <Route path="/contact"        element={<Contact />}       />
        <Route path="/submit"         element={<SubmitProduct />} />
        <Route path="/submit-product" element={<SubmitProduct />} />
        <Route path="/login"          element={<Login />}         />
        <Route path="*"               element={<NotFound />}      />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
