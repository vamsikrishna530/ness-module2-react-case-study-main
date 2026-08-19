import { useEffect, useMemo, useState } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import TripCard from "../components/TripCard";
import { deleteTrip, getTrips } from "../services/api";

function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingById, setDeletingById] = useState({});

  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState("");

  useEffect(() => {
    async function loadTrips() {
      try {
        setLoading(true);
        setError("");
        const data = await getTrips({ search: search.trim(), destination: destination.trim() });
        setTrips(data || []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(loadTrips, 300);
    return () => clearTimeout(timer);
  }, [search, destination]);

  const destinationOptions = useMemo(() => {
    return [...new Set(trips.map((trip) => trip.destination).filter(Boolean))];
  }, [trips]);

  async function handleDelete(id) {
    const confirmed = window.confirm("Delete this trip permanently?");
    if (!confirmed) {
      return;
    }

    try {
      setDeletingById((prev) => ({ ...prev, [id]: true }));
      await deleteTrip(id);
      setTrips((prev) => prev.filter((trip) => trip.id !== id));
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeletingById((prev) => ({ ...prev, [id]: false }));
    }
  }

  return (
    <section className="container page-stack">
      <div>
        <h1>My Trips</h1>
        <p>Browse, search, and manage all saved itineraries.</p>
      </div>

      <div className="filters-row">
        <label className="field">
          <span>Search</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by trip name or notes"
          />
        </label>

        <label className="field">
          <span>Destination</span>
          <select value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">All destinations</option>
            {destinationOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? <Loader message="Loading saved trips..." /> : null}
      <ErrorMessage message={error} />

      {!loading && !error && !trips.length ? (
        <div className="empty-state">
          <h2>No saved trips yet</h2>
          <p>Generate your first itinerary from the planner and save it here.</p>
        </div>
      ) : null}

      <div className="trip-grid">
        {trips.map((trip) => (
          <TripCard
            key={trip.id}
            trip={trip}
            onDelete={handleDelete}
            deleting={Boolean(deletingById[trip.id])}
          />
        ))}
      </div>
    </section>
  );
}

export default TripsPage;
