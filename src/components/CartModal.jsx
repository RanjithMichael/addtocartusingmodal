import { useCart } from '../context/CartContext';

const CartModal = ({ isOpen, onClose }) => {
  const { cart, removeFromCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start pt-20 z-50">
      <div className="bg-white p-6 w-[90%] max-w-md rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Cart Items</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul className="space-y-4">
            {cart.map(item => (
              <li key={item.id} className="flex justify-between items-center border-b pb-2">
                <img src={item.image} alt={item.title} className="h-12 w-12" />
                <p className="text-sm flex-1 px-2">{item.title}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 font-bold hover:text-red-700"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <button onClick={onClose} className="mt-4 w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-700">
          Close
        </button>
      </div>
    </div>
  );
};

export default CartModal;
