import { Link } from "react-router-dom";
import { Seo } from "../utils/seo.jsx";

const NotFound = () => (
  <>
    <Seo title="Page Not Found" description="That page doesn't exist." path="/404" />
    <section className="section">
      <div className="container-px text-center">
        <div className="font-display text-8xl text-brand-red">404</div>
        <h1 className="heading mt-2">Page not found</h1>
        <p className="text-white/60 mt-3">
          The page you're after may have moved or never existed.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Back to Home
        </Link>
      </div>
    </section>
  </>
);

export default NotFound;
