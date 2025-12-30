import React, { useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import Skeleton from './Skeleton';
import ConfirmDialog from './ConfirmDialog';

const ProductList = ({ setCurrentId, onEdit }) => {
    const {
        productList,
        productCreate,
        productUpdate,
        productDelete,
        getAllProducts,
        removeProduct
    } = useProducts();

    const [deleteId, setDeleteId] = useState(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [minLoadingTime, setMinLoadingTime] = useState(true);

    const { loading, error, products } = productList;
    const { success: successCreate } = productCreate;
    const { success: successUpdate } = productUpdate;
    const { success: successDelete } = productDelete;

    useEffect(() => {
        getAllProducts();

        // Minimum loading time of 1 second
        const timer = setTimeout(() => {
            setMinLoadingTime(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, [successCreate, successUpdate, successDelete]);

    const handleDelete = (id) => {
        setDeleteId(id);
        setIsConfirmOpen(true);
    };

    const confirmDelete = () => {
        removeProduct(deleteId);
        setIsConfirmOpen(false);
        setDeleteId(null);
    };

    const handleEdit = (id) => {
        setCurrentId(id);
        onEdit();
    }

    if (loading || minLoadingTime) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Skeleton />
                <Skeleton />
                <Skeleton />
                <Skeleton />
                <Skeleton />
                <Skeleton />
            </div>
        )
    }

    if (error) {
        return <div className="text-red-500 text-center">{error}</div>;
    }

    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 max-w-md">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                    </svg>
                    <p className="text-gray-500 text-lg font-medium mb-1">no products available</p>
                    <p className="text-gray-400">add new products to see here</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <ConfirmDialog
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Product"
                message="Are you sure you want to delete this product? This action cannot be undone."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div key={product._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                        <p className="text-gray-600 mb-1">Category: {product.category}</p>
                        <p className="text-gray-600 mb-1">Color: {product.color}</p>
                        <p className="text-blue-600 font-bold text-lg mb-4">${Number(product.price).toFixed(2)}</p>
                        <div className="flex justify-between">
                            <button onClick={() => handleEdit(product._id)} className="text-blue-500 hover:text-blue-700 font-medium">Edit</button>
                            <button onClick={() => handleDelete(product._id)} className="text-red-500 hover:text-red-700 font-medium">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default ProductList;
