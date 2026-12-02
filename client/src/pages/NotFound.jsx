// Fallback page for unknown URLs.
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" intro="The page you are looking for does not exist or has been moved." />
      <section className="section">
        <div className="container narrow">
          <Link to="/" className="button button-primary">Back to the home page</Link>
        </div>
      </section>
    </>
  );
}
