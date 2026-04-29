import ProductList from '../components/ProductList';
import { products } from '../data/products';

function FeaturedProducts() {
    const featuredItems = products.filter((product) => product.featured);

    return (
        <div className="products-list">
            <h3>Featured Products</h3>
            <ProductList items={featuredItems} />
        </div>
    );
}

export default FeaturedProducts;
