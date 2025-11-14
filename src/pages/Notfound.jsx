import { Link } from "react-router-dom";
const NotFound = () => {
  return (
    <div className="notfound">
      <h2>404 - Page Not Found</h2>
      <p>The page you requested does not exist.</p>

      <Link to="/">Go Back Home</Link>
    </div>
  );
};

export default NotFound;
