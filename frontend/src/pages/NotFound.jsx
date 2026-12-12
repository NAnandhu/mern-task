import { Link } from 'react-router-dom';

export default function NotFound() {
  return <div className="not-found"><h1>404</h1><p>Page not found</p><Link className="primary-button" to="/today">Go to today</Link></div>;
}
