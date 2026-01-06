import { useEffect, useState } from "react";
import { fetchProducts } from "../api/productService";
import { Product } from "../types/product";
import ProductList from "../components/ProductList";
import ProductDetail from "../components/ProductDetail";
import SearchBox from "../components/SearchBox";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <SearchBox value={search} onChange={setSearch} />

    {!selectedProduct ? (
  <ProductList
    products={filteredProducts}
    onSelect={setSelectedProduct}
  />
) : (
  <ProductDetail 
    product={selectedProduct} 
    onBack={() => setSelectedProduct(null)}
  />
)}
    </>
  );
};

export default ProductsPage;
