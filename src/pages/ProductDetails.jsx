import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';

function ProductDetails() {
    const { id } = useParams();
    const product = getProductById(id);

    if (!product) {
        return (
            <section className="page page-not-found">
                <h2>Product Not Found</h2>
                <p>We could not find the product you were looking for.</p>
                <Link to="/products" className="button button-primary">
                    Back to Products
                </Link>
            </section>
        );
    }

    return (
        <section className="page page-details">
            <div className="details-card">
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <p className="detail-price">Price: <strong>${product.price}</strong></p>
                    <p>Status: {product.featured ? 'Featured Product' : 'Regular Product'}</p>
                </div>
                <div className="details-actions">
                    <Link to="/products" className="button button-secondary">
                        Back to Products
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ProductDetails;
