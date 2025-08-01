import { useCart } from '../context/CartContext';

const Navbar = ({ onCartClick }) => {
  const { cart } = useCart();

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">🛍️ Fake Store</h1>
      <button
        onClick={onCartClick}
        className="relative px-4 py-2 bg-blue-600 rounded hover:bg-blue-500"
      >
        Cart
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 rounded-full text-xs px-2 py-0.5">
            {cart.length}
          </span>
        )}
      </button>
    </nav>
  );
};

export default Navbar;
