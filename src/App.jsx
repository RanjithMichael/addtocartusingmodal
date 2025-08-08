import Navbar from './components/Navbar'
import Products from './pages/Products'
import CartModal from './components/CartModal'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Products />
      <CartModal />
    </CartProvider>
  )
}

export default App

