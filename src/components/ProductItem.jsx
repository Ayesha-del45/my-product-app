const ProductItem = ({ product }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <img src={product.thumbnail} alt={product.title} width="100%" />
      <h3>{product.title}</h3>
      <p>💲 {product.price}</p>
      <p>📦 {product.category}</p>
    </div>
  );
};

export default ProductItem;