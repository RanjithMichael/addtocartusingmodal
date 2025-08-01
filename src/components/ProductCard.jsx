const ProductCard = ({ product, addToCart }) => (
  <div className="border p-4 rounded-xl shadow hover:scale-105 transition-all">
    <img src={product.image} alt={product.title} className="h-40 mx-auto" />
    <h2 className="text-md font-semibold mt-2">{product.title}</h2>
    <p className="font-bold text-lg mt-1">${product.price}</p>
    <button
      className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  </div>
);

export default ProductCard;
