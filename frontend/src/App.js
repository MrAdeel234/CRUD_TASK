import React, { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Header from './components/Header';

function App() {
  const [currentId, setCurrentId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddClick = () => {
    setCurrentId(null);
    setIsModalOpen(true);
  }

  const handleEditClick = () => {
    setIsModalOpen(true);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onAddClick={handleAddClick} />
      <div className="container mx-auto px-4 py-8">
        <ProductForm
          currentId={currentId}
          setCurrentId={setCurrentId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
        <ProductList setCurrentId={setCurrentId} onEdit={handleEditClick} />
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
