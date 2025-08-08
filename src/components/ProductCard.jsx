import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-xl transition p-4 flex flex-col items-center">
      <img src={product.image} alt={product.title} className="h-40 object-contain mb-4" />
      <h2 className="text-lg font-semibold text-center">{product.title}</h2>
      <p className="text-indigo-600 font-bold mt-2">₹{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
