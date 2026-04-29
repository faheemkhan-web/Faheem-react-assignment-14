import { NavLink, Outlet } from 'react-router-dom';

function Products() {
    return (
        <section className="page page-products">
            <div className="products-top">
                <div>
                    <h2>Products</h2>
                    <p>Choose a category to view all or featured products.</p>
                </div>
                <div className="products-tabs">
                    <NavLink to="." end className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
                        All Products
                    </NavLink>
                    <NavLink to="featured" className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
                        Featured
                    </NavLink>
                </div>
            </div>
            <Outlet />
        </section>
    );
}

export default Products;
