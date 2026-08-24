import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page page--not-found">
      <p className="eyebrow"></p>
      <h1 className="display display--404">404</h1>
      <h2 className="section-title">Page Not Found</h2>
      <p className="lede">
        This path doesn't match any route in the app. If you typed it by hand,
        double-check the spelling -- otherwise, head back home.
      </p>
      <Link to="/" className="btn btn--primary">
        &larr; Back to Home
      </Link>
    </section>
  );
}