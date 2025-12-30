import axios from 'axios';
import { toast } from 'react-toastify';
import {
    PRODUCT_LIST_REQUEST,
    PRODUCT_LIST_SUCCESS,
    PRODUCT_LIST_FAIL,
    PRODUCT_CREATE_REQUEST,
    PRODUCT_CREATE_SUCCESS,
    PRODUCT_CREATE_FAIL,
    PRODUCT_UPDATE_REQUEST,
    PRODUCT_UPDATE_SUCCESS,
    PRODUCT_UPDATE_FAIL,
    PRODUCT_DELETE_REQUEST,
    PRODUCT_DELETE_SUCCESS,
    PRODUCT_DELETE_FAIL,
} from '../constants/productConstants';

// Base URL handled by proxy or full URL
const API_URL = 'http://localhost:8000/api/products';

export const listProducts = () => async (dispatch) => {
    try {
        dispatch({ type: PRODUCT_LIST_REQUEST });

        const { data } = await axios.get(API_URL);

        dispatch({
            type: PRODUCT_LIST_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: PRODUCT_LIST_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
    }
};

export const createProduct = (productData) => async (dispatch) => {
    try {
        dispatch({ type: PRODUCT_CREATE_REQUEST });

        const { data } = await axios.post(API_URL, productData);

        dispatch({
            type: PRODUCT_CREATE_SUCCESS,
            payload: data,
        });
        toast.success('Product added successfully!');
    } catch (error) {
        dispatch({
            type: PRODUCT_CREATE_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
        toast.error('Failed to add product');
    }
};

export const updateProduct = (id, productData) => async (dispatch) => {
    try {
        dispatch({ type: PRODUCT_UPDATE_REQUEST });

        const { data } = await axios.put(`${API_URL}/${id}`, productData);

        dispatch({
            type: PRODUCT_UPDATE_SUCCESS,
            payload: data,
        });
        toast.success('Product updated successfully!');
    } catch (error) {
        dispatch({
            type: PRODUCT_UPDATE_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
        toast.error('Failed to update product');
    }
};

export const deleteProduct = (id) => async (dispatch) => {
    try {
        dispatch({ type: PRODUCT_DELETE_REQUEST });

        await axios.delete(`${API_URL}/${id}`);

        dispatch({
            type: PRODUCT_DELETE_SUCCESS,
        });
        toast.success('Product deleted successfully!');
    } catch (error) {
        dispatch({
            type: PRODUCT_DELETE_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
        toast.error('Failed to delete product');
    }
};
