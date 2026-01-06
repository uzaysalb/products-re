import React from 'react';
import { Product } from '../types/product';

interface Props {
    product: Product;
    onBack: () => void;
}

const ProductDetail = ({ product, onBack } : Props) => {
  return (
    <div>
        <button onClick={onBack}>Geri</button>
        <div>
            <img src={product.image} alt={product.title}
        width={300} height={200} loading="lazy"/> 
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <strong>{product.price}</strong>
        </div>
    </div>
  )
}

export default ProductDetail