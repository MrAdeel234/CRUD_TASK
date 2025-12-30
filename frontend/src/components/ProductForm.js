import React, { useState, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';

const ProductForm = ({ currentId, setCurrentId, isOpen, onClose }) => {
    const {
        productList,
        productCreate,
        productUpdate,
        addProduct,
        editProduct
    } = useProducts();

    const [productData, setProductData] = useState({
        name: '',
        category: '',
        price: '',
        color: '',
    });
    const [localLoading, setLocalLoading] = useState(false);

    const { products } = productList;
    const { loading: createLoading } = productCreate;
    const { loading: updateLoading } = productUpdate;

    const isSubmitting = createLoading || updateLoading;

    const productToEdit = currentId ? products.find((p) => p._id === currentId) : null;

    useEffect(() => {
        if (productToEdit) {
            setProductData(productToEdit);
        } else {
            setProductData({
                name: '',
                category: '',
                price: '',
                color: '',
            });
        }
    }, [productToEdit, currentId]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (currentId) {
            editProduct(currentId, productData);
            handleClose();
        } else {
            setLocalLoading(true);
            setTimeout(() => {
                addProduct(productData);
                setLocalLoading(false);
                handleClose();
            }, 1000);
        }
    };

    const handleClose = () => {
        setProductData({
            name: '',
            category: '',
            price: '',
            color: '',
        });
        setCurrentId(null);
        onClose();
    }

    // Using standard CSS color names
    const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Silver', 'Gold', 'Navy', 'Gray', 'Purple', 'Other'];

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-lg relative overflow-hidden">
                {localLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white bg-opacity-60 backdrop-blur-[2px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-2"></div>
                        <p className="text-blue-600 font-semibold italic">Processing...</p>
                    </div>
                )}

                <div className={`transition-all duration-300 ${localLoading ? 'blur-sm pointer-events-none' : ''}`}>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">{currentId ? 'Edit Product' : 'Add New Product'}</h2>
                        <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
                            &times;
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
                            <input
                                type="text"
                                placeholder="Enter product name"
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                value={productData.name}
                                onChange={(e) => setProductData({ ...productData, name: e.target.value })}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                            <select
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-white"
                                value={productData.category}
                                onChange={(e) => setProductData({ ...productData, category: e.target.value })}
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Home">Home</option>
                                <option value="Sports">Sports</option>
                                <option value="Books">Books</option>
                                <option value="Toys">Toys</option>
                                <option value="Beauty">Beauty</option>
                                <option value="Gaming">Gaming</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Price</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="Enter price"
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                value={productData.price}
                                onKeyDown={(e) => {
                                    // Prevent minus, plus, and 'e' keys
                                    if (e.key === '-' || e.key === '+' || e.key === 'e' || e.key === 'E') {
                                        e.preventDefault();
                                    }
                                }}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (val < 0) return; // Prevent negative input
                                    setProductData({ ...productData, price: val })
                                }}
                                required
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2">Color</label>
                            <select
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-white"
                                value={productData.color}
                                onChange={(e) => setProductData({ ...productData, color: e.target.value })}
                                required
                            >
                                <option value="">Select Color</option>
                                {colors.map((color) => (
                                    <option key={color} value={color}>{color}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center justify-end">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting && (
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {isSubmitting ? 'Saving...' : (currentId ? 'Update' : 'Add')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProductForm;
