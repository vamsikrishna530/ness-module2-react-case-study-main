import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function HomePage({ tripCount, loading, error }) {
  return (
    <section className="container home-page">
      <div className="home-hero">
        <p className="eyebrow">AI-Powered Holiday Planning</p>
        <h1>Tripify builds your trip in seconds, not hours.</h1>
        <p>
          Tell us where you want to go, how long you have, and what you love. Tripify generates a day-by-day
          itinerary and lets you tweak it with AI activity swaps.
        </p>
        <div className="home-actions">
          <Link to="/plan" className="btn btn--primary">
            Start Planning
          </Link>
          <Link to="/trips" className="btn btn--ghost">
            View Saved Trips
          </Link>
        </div>
      </div>

      <div className="stats-card">
        <h2>Saved Trips</h2>
        {loading ? <Loader message="Fetching trip count..." /> : <p className="stats-number">{tripCount}</p>}
        <ErrorMessage message={error} />
      </div>
    </section>
  );
}

export default HomePage;
