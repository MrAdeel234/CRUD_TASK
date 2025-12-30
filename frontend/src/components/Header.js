import React from 'react';

const Header = ({ onAddClick }) => {
    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-800">EStore</h1>
                <button
                    onClick={onAddClick}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    Add Product
                </button>
            </div>
        </header>
    );
};

export default Header;
