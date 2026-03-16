import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center">
            <h1 className="text-6xl font-bold text-navy mb-4">404</h1>
            <p className="text-xl text-gray-600 mb-8">Page not found</p>
            <Link to="/" className="bg-teal text-white px-6 py-2 rounded-lg font-medium hover:bg-teal/90 transition-colors">
                Back to Home
            </Link>
        </div>
    );
};

export default NotFoundPage;
