import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './layout/Navbar.jsx'
import Whatsapp from './components/Whatsapp.jsx'
import Home from './pages/Home.jsx'
import Boys from './pages/Boys.jsx'
import Girls from './pages/Girls.jsx'
import Kids from './pages/Kids.jsx'
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";
import Footer from "./layout/Footer.jsx";
import Auth from "./pages/Auth";

const LayoutWithNavAndFooter = ({ children }) => {
  return (
    <>
      <Navbar />

      {children}
      <Whatsapp />
    </>
  );
};

function App() {
  return (
    <>
      <CartProvider>

        <Routes>
          <Route path="/" element={<LayoutWithNavAndFooter><Home /></LayoutWithNavAndFooter>} />
          <Route path="/boys" element={<LayoutWithNavAndFooter><Boys /></LayoutWithNavAndFooter>} />
          <Route path="/girls" element={<LayoutWithNavAndFooter><Girls /></LayoutWithNavAndFooter>} />
          <Route path="/kids" element={<LayoutWithNavAndFooter><Kids /></LayoutWithNavAndFooter>} />
          <Route path="/product/:id" element={<LayoutWithNavAndFooter><ProductDetails /></LayoutWithNavAndFooter>} />
          <Route path="/cart" element={<LayoutWithNavAndFooter><Cart /></LayoutWithNavAndFooter>} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/auth" element={<Auth />} />

        </Routes>
        <Footer />
      </CartProvider>
    </>
  );
}

export default App;