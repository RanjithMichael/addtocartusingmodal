import { useState } from 'react';
import Navbar from './components/Navbar';
import CartModal from './components/CartModal';
import Products from './pages/Products';
import { CartProvider } from './context/CartContext';

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <Products />
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </CartProvider>
  );
};

export default App;

