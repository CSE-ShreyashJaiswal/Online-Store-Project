import { useState, useEffect } from 'react';
import { getItems, getCategories } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [items, setItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const { addItem } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCategories();
        fetchItems();
    }, []);

    useEffect(() => {
        fetchItems(selectedCategory);
    }, [selectedCategory]);

    const fetchCategories = async () => {
        try {
            const { data } = await getCategories();
            setCategories(data);
        } catch (error) {
            console.error("Failed to load categories", error);
        }
    };

    const fetchItems = async (categoryId = null) => {
        try {
            const { data } = await getItems(categoryId);
            setItems(data);
        } catch (error) {
            console.error("Failed to load items", error);
        }
    };

    const handleAddToCart = async (itemId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        await addItem(itemId, 1);
        alert("Item added to cart!");
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
            {/* Sidebar for Categories */}
            <aside className="w-64 flex-shrink-0">
                <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Categories</h2>
                    <ul className="space-y-2">
                        <li>
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`w-full text-left px-3 py-2 rounded-md transition ${selectedCategory === null
                                        ? 'bg-blue-50 text-blue-600 font-medium'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                All Products
                            </button>
                        </li>
                        {categories.map((cat) => (
                            <li key={cat.id}>
                                <button
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`w-full text-left px-3 py-2 rounded-md transition ${selectedCategory === cat.id
                                            ? 'bg-blue-50 text-blue-600 font-medium'
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                    title={cat.description}
                                >
                                    {cat.name} ({cat.itemCount})
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Main Product Grid */}
            <main className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    {selectedCategory
                        ? categories.find(c => c.id === selectedCategory)?.name + ' Products'
                        : 'All Products'}
                </h1>

                {items.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                        <p className="text-gray-500 text-lg">No products found in this category.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300 border border-gray-100 flex flex-col">
                                <div className="h-48 bg-gray-100 flex items-center justify-center border-b border-gray-100">
                                    <span className="text-4xl text-gray-300">📦</span>
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                                        <span className="text-lg font-bold text-blue-600">${item.price.toFixed(2)}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4 bg-gray-50 inline-block px-2 py-1 rounded w-max">
                                        {item.category?.name || 'Uncategorized'}
                                    </p>
                                    <div className="mt-auto">
                                        <button
                                            onClick={() => handleAddToCart(item.id)}
                                            className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Home;
