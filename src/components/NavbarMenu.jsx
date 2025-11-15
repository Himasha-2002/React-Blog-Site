import { Link } from "react-router-dom";

export default function NavbarMenu() {
  return (
    <nav className="d-flex justify-content-center p-3" style={{ borderBottom: "1px solid #333" }}>
      <Link to="/" className="btn btn-outline-light mx-2">Home</Link>
      <Link to="/new" className="btn btn-outline-light mx-2">New Post</Link>
    </nav>
  );
}
