import { Link } from 'react-router-dom';

function ProductList({ items }) {
    return (
        <div className="product-grid">
            {items.map((product) => (
                <article key={product.id} className="product-card">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-meta">
                        <span className="price">${product.price}</span>
                        <Link to={`/product/${product.id}`} className="button button-secondary">
                            View Details
                        </Link>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default ProductList;
