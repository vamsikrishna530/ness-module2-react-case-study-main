import { Link } from "react-router-dom";

function TripCard({ trip, onDelete, deleting }) {
  return (
    <article className="trip-card">
      <h3>{trip.tripName || `${trip.days} Days in ${trip.destination}`}</h3>
      <p className="trip-card__meta">
        <strong>Destination:</strong> {trip.destination}
      </p>
      <p className="trip-card__meta">
        <strong>Days:</strong> {trip.days}
      </p>
      <p className="trip-card__meta">
        <strong>Estimated Cost/Person:</strong> {trip.currency || "INR"} {trip.estimatedCostPerPerson}
      </p>
      <p className="trip-card__meta">
        <strong>Rating:</strong> {trip.rating || 0}/5
      </p>
      <div className="trip-card__actions">
        <Link to={`/trips/${trip.id}`} className="btn btn--ghost">
          View Details
        </Link>
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => onDelete(trip.id)}
          disabled={deleting}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}

export default TripCard;
