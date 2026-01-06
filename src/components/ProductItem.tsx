import { Product } from "../types/product";

interface Props {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductItem = ({ product, onClick }: Props) => {
  return (
    <li onClick={() => onClick(product)}>
     <img src={product.image} alt={product.title}
        width={100} height={100} loading="lazy"/> 
     <h3> {product.title} </h3>
     <strong> ${product.price} </strong>
    </li>
  );
};

export default ProductItem;
