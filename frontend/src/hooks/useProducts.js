import { useDispatch, useSelector } from 'react-redux';
import {
    listProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from '../redux/actions/productActions';

export const useProducts = () => {
    const dispatch = useDispatch();

    const productList = useSelector((state) => state.productList);
    const productCreate = useSelector((state) => state.productCreate);
    const productUpdate = useSelector((state) => state.productUpdate);
    const productDelete = useSelector((state) => state.productDelete);

    const getAllProducts = () => dispatch(listProducts());
    const addProduct = (productData) => dispatch(createProduct(productData));
    const editProduct = (id, productData) => dispatch(updateProduct(id, productData));
    const removeProduct = (id) => dispatch(deleteProduct(id));

    return {
        // States
        productList,
        productCreate,
        productUpdate,
        productDelete,
        // Actions
        getAllProducts,
        addProduct,
        editProduct,
        removeProduct,
    };
};
