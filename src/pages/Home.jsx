import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="page page-home">
            <div className="banner">
                <h1>Welcome to Faheem's shop</h1>
                <p>Browse amazing products with Faheem</p>
                <Link to="/products" className="button button-primary">
                    Browse Products
                </Link>
            </div>
        </section>
    );
}

export default Home;
