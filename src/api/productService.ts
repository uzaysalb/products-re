import {Product} from '../types/product';

const API_URL = "https://fakestoreapi.com/products";

export const fetchProducts = async (): Promise<Product[]> => {
    const response = await fetch(API_URL);
 
    if (!response.ok) {
        throw new Error('Ürünler alınırken bir hata oluştu');
    }

    return response.json();
}