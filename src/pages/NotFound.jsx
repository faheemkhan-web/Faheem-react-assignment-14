import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="page page-not-found">
            <h2>404 - Page Not Found</h2>
            <p>Sorry, this page does not exist.</p>
            <Link to="/" className="button button-primary">
                Back to Home
            </Link>
        </section>
    );
}

export default NotFound;
