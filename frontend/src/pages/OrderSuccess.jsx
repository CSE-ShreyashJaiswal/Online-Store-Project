import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
    return (
        <div className="min-h-[70vh] flex items-center justify-center pt-8">
            <div className="bg-white p-10 rounded-lg shadow-sm border border-gray-100 text-center max-w-md w-full mx-4">
                <div className="flex justify-center mb-6">
                    <CheckCircle className="w-20 h-20 text-green-500" />
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
                <p className="text-gray-600 mb-8">
                    Thank you for your purchase. We have received your order and are currently processing it.
                </p>

                <div className="space-y-3">
                    <Link
                        to="/"
                        className="block w-full bg-blue-600 text-white py-2 px-4 rounded-md font-medium hover:bg-blue-700 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
