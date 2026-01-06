import { Product } from "../types/product";
 import ProductItem from "./ProductItem"; 

interface Props { 
products: Product[]; 
onSelect: (product: Product) => void; 
} 

const ProductList = ({ products, onSelect }: Props) => { 
return ( 
<ul> 
{products.map((product) => ( 
<ProductItem key={product.id} product={product} onClick={onSelect} /> ))} </ul> ); 
}; 

export default ProductList;
