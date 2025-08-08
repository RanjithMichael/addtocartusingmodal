
import { useCart } from '../context/CartContext'
import { useEffect, useState } from 'react'

function CartModal() {
  const {
    cartItems,
    isCartOpen,
    toggleCart,
    updateQuantity,
    removeFromCart,
  } = useCart()

  const [total, setTotal] = useState(0)

  useEffect(() => {
    const sum = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    )
    setTotal(sum)
  }, [cartItems])

  if (!isCartOpen) return null

  return (
    <div className="fixed top-0 right-0 w-full sm:w-96 h-full bg-white shadow-lg p-6 z-50 overflow-y-auto border-l border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600">🛒 Your Cart</h2>
      <button
        onClick={toggleCart}
        className="text-sm text-red-500 mb-4 underline hover:text-red-700"
      >
        Close
      </button>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cartItems.map((item) => (
              <li key={item.id} className="border-b pb-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{item.title}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    −
                  </button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t pt-4">
            <p className="text-lg font-bold">Total: ₹{total.toFixed(2)}</p>
            <button
              onClick={() => alert('Checkout coming soon!')}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default CartModal