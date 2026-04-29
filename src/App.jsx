import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import AllProducts from './pages/AllProducts';
import FeaturedProducts from './pages/FeaturedProducts';
import ProductDetails from './pages/ProductDetails';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter>
            <div className="app-shell">
                <header className="app-header">
                    <div className="brand">React Shop</div>
                    <nav className="main-nav">
                        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                            Home
                        </NavLink>
                        <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                            Products
                        </NavLink>
                    </nav>
                </header>

                <main className="app-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />}>
                            <Route index element={<AllProducts />} />
                            <Route path="featured" element={<FeaturedProducts />} />
                        </Route>
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
