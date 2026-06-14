import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { placeOrder } from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const CartPage = () => {
    const { cart, removeItem, fetchCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [shippingAddress, setShippingAddress] = useState(user?.address || '');

    if (!user) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold mb-4">Please log in to view your cart</h2>
                <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700">
                    Log In
                </Link>
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any items yet.</p>
                <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700">
                    Start Shopping
                </Link>
            </div>
        );
    }

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setIsPlacingOrder(true);
        try {
            await placeOrder(user.id, { shippingAddress });
            await fetchCart(); // Refresh cart (will be empty)
            navigate('/order-success');
        } catch (error) {
            console.error("Failed to place order", error);
            alert("Failed to place order. Please try again.");
            setIsPlacingOrder(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h2>
                <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
                    <ul className="divide-y divide-gray-100">
                        {cart.items.map((item) => (
                            <li key={item.id} className="p-6 flex items-center">
                                <div className="h-20 w-20 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                                    <span className="text-2xl">📦</span>
                                </div>
                                <div className="ml-6 flex-1">
                                    <div className="flex justify-between">
                                        <h3 className="text-lg font-medium text-gray-900">{item.itemName}</h3>
                                        <p className="text-lg font-bold text-gray-900">${item.lineTotal.toFixed(2)}</p>
                                    </div>
                                    <div className="mt-2 text-sm text-gray-500 flex justify-between items-end">
                                        <p>Qty: {item.quantity} × ${item.itemPrice.toFixed(2)}</p>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-red-500 hover:text-red-700 flex items-center"
                                        >
                                            <Trash2 className="w-4 h-4 mr-1" />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96">
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 sticky top-24">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>

                    <div className="flex justify-between mb-4 text-gray-600">
                        <span>Subtotal ({cart.items.reduce((a, b) => a + b.quantity, 0)} items)</span>
                        <span>${cart.totalPrice.toFixed(2)}</span>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mb-6">
                        <div className="flex justify-between font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>${cart.totalPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <form onSubmit={handlePlaceOrder}>
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Shipping Address
                            </label>
                            <textarea
                                required
                                rows="3"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                value={shippingAddress}
                                onChange={(e) => setShippingAddress(e.target.value)}
                                placeholder="Enter your full shipping address"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isPlacingOrder}
                            className={`w-full py-3 px-4 rounded-md font-bold text-white transition ${isPlacingOrder ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                                }`}
                        >
                            {isPlacingOrder ? 'Processing...' : 'Place Order'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
