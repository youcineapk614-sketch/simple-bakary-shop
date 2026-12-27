import { useLocation } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-xl">Oops! Page not found: {location.pathname}</p>
      <a href="/" className="text-primary underline">
        Return to Home
      </a>
    </div>
  );
};

export default NotFound;
