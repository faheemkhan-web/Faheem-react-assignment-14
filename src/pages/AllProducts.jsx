import ProductList from '../components/ProductList';
import { products } from '../data/products';

function AllProducts() {
    return (
        <div className="products-list">
            <h3>All Products</h3>
            <ProductList items={products} />
        </div>
    );
}

export default AllProducts;
