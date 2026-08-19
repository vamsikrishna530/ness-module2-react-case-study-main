import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import DayPanel from "../components/DayPanel";
import { getAlternatives, getTripById, updateTrip } from "../services/api";

function replaceActivityInItinerary(itinerary, activityId, replacement) {
  return itinerary.map((day) => ({
    ...day,
    activities: day.activities.map((activity) =>
      activity.activityId === activityId
        ? {
            ...activity,
            ...replacement,
          }
        : activity,
    ),
  }));
}

function TripDetailPage() {
  const { id } = useParams();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  const [alternativesByActivity, setAlternativesByActivity] = useState({});
  const [selectedDayNumber, setSelectedDayNumber] = useState(null);

  useEffect(() => {
    async function loadTrip() {
      try {
        setLoading(true);
        setError("");
        const data = await getTripById(id);
        setTrip(data);
        if (data?.itinerary?.length) {
          setSelectedDayNumber(data.itinerary[0].dayNumber);
        }
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadTrip();
  }, [id]);

  const groupedDays = useMemo(() => trip?.itinerary || [], [trip]);
  const selectedDay = useMemo(() => {
    if (!groupedDays.length) {
      return null;
    }

    return groupedDays.find((day) => day.dayNumber === selectedDayNumber) || groupedDays[0];
  }, [groupedDays, selectedDayNumber]);

  function updateEditableField(field, value) {
    setTrip((prev) => ({ ...prev, [field]: value }));
    setSaveSuccess("");
    setSaveError("");
  }

  async function handleSaveEdits(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setSaveError("");
      setSaveSuccess("");

      const payload = {
        tripName: trip.tripName,
        userNotes: trip.userNotes || "",
        rating: Number(trip.rating) || 0,
      };

      const updated = await updateTrip(id, payload);
      setTrip(updated);
      setSaveSuccess("Trip details updated.");
    } catch (saveErr) {
      setSaveError(saveErr.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSwap(activityId, reason) {
    try {
      setAlternativesByActivity((prev) => ({
        ...prev,
        [activityId]: { loading: true, error: "", data: null },
      }));

      const data = await getAlternatives(id, activityId, reason || "");

      setAlternativesByActivity((prev) => ({
        ...prev,
        [activityId]: { loading: false, error: "", data },
      }));
    } catch (swapErr) {
      setAlternativesByActivity((prev) => ({
        ...prev,
        [activityId]: { loading: false, error: swapErr.message, data: null },
      }));
    }
  }

  function handleApplyAlternative(activityId, alternative) {
    setTrip((prev) => ({
      ...prev,
      itinerary: replaceActivityInItinerary(prev.itinerary, activityId, alternative),
    }));

    setAlternativesByActivity((prev) => ({
      ...prev,
      [activityId]: {
        ...prev[activityId],
        data: null,
      },
    }));
  }

  if (loading) {
    return (
      <section className="container page-stack">
        <Loader message="Loading trip details..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="container page-stack">
        <ErrorMessage message={error} />
      </section>
    );
  }

  if (!trip) {
    return null;
  }

  return (
    <section className="container page-stack">
      <div>
        <h1>{trip.tripName}</h1>
        <p>{trip.summary}</p>
      </div>

      <form className="trip-edit-form" onSubmit={handleSaveEdits}>
        <label className="field">
          <span>Trip Name</span>
          <input
            type="text"
            value={trip.tripName || ""}
            onChange={(e) => updateEditableField("tripName", e.target.value)}
          />
        </label>

        <label className="field field--full">
          <span>User Notes</span>
          <textarea
            rows="4"
            value={trip.userNotes || ""}
            onChange={(e) => updateEditableField("userNotes", e.target.value)}
          />
        </label>

        <label className="field">
          <span>Rating (1-5)</span>
          <input
            type="number"
            min="1"
            max="5"
            value={trip.rating || 0}
            onChange={(e) => updateEditableField("rating", e.target.value)}
          />
        </label>

        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {saveSuccess ? <p className="success-message">{saveSuccess}</p> : null}
      <ErrorMessage message={saveError} />

      <div className="tabs-shell" role="tablist" aria-label="Trip days">
        {groupedDays.map((day) => (
          <button
            key={`${trip.id}-${day.dayNumber}`}
            type="button"
            className={`tab-chip ${selectedDay?.dayNumber === day.dayNumber ? "tab-chip--active" : ""}`}
            role="tab"
            aria-selected={selectedDay?.dayNumber === day.dayNumber}
            onClick={() => setSelectedDayNumber(day.dayNumber)}
          >
            Day {day.dayNumber}
          </button>
        ))}
      </div>

      {selectedDay ? (
        <DayPanel
          key={`${trip.id}-${selectedDay.dayNumber}`}
          day={selectedDay}
          alternativesByActivity={alternativesByActivity}
          onSwap={handleSwap}
          onApplyAlternative={handleApplyAlternative}
        />
      ) : null}
    </section>
  );
}

export default TripDetailPage;
