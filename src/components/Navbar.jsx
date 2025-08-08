
import { useCart } from '../context/CartContext'

function Navbar() {
  const { toggleCart, cartItems } = useCart()

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">🛍️ MyStore</h1>
      <button
        onClick={toggleCart}
        className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold hover:bg-indigo-100 transition"
      >
        Cart ({cartItems.length})
      </button>
    </nav>
  )
}

export default Navbar