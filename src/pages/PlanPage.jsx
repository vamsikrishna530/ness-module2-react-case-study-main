import { useEffect, useState } from "react";
import TripForm from "../components/TripForm";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import DayPanel from "../components/DayPanel";
import { generateTrip, getDestinations, saveTrip } from "../services/api";

function PlanPage() {
  const [destinations, setDestinations] = useState([]);
  const [destinationsLoading, setDestinationsLoading] = useState(true);
  const [destinationsError, setDestinationsError] = useState("");

  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState("");
  const [generatedTrip, setGeneratedTrip] = useState(null);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  useEffect(() => {
    async function loadDestinations() {
      try {
        setDestinationsLoading(true);
        setDestinationsError("");
        const data = await getDestinations();
        setDestinations(data || []);
      } catch (error) {
        setDestinationsError(error.message);
      } finally {
        setDestinationsLoading(false);
      }
    }

    loadDestinations();
  }, []);

  async function handleGenerate(values) {
    try {
      setGenerating(true);
      setGenerateError("");
      setSaveError("");
      setSaveSuccess("");
      const data = await generateTrip(values);
      setGeneratedTrip(data);
    } catch (error) {
      setGenerateError(error.message);
    } finally {
      setGenerating(false);
    }
  }

  async function handleSave() {
    if (!generatedTrip) {
      return;
    }

    try {
      setSaving(true);
      setSaveError("");
      setSaveSuccess("");
      const saved = await saveTrip(generatedTrip);
      setGeneratedTrip(saved);
      setSaveSuccess("Trip saved successfully.");
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="container page-stack">
      <div>
        <h1>Plan Your Trip</h1>
        <p>Create a custom AI itinerary based on your travel style.</p>
      </div>

      {destinationsLoading ? <Loader message="Loading destinations..." /> : null}
      <ErrorMessage message={destinationsError} />

      <TripForm
        destinations={destinations}
        loading={generating}
        onSubmit={handleGenerate}
      />

      {generating ? (
        <Loader message="Planning your trip... this can take up to 15 seconds" />
      ) : null}
      <ErrorMessage message={generateError} />

      {generatedTrip ? (
        <section className="generated-trip">
          <div className="generated-trip__header">
            <div>
              <h2>{generatedTrip.tripName}</h2>
              <p>{generatedTrip.summary}</p>
            </div>
            <button type="button" className="btn btn--primary" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save Trip"}
            </button>
          </div>

          {generatedTrip.itinerary?.map((day) => (
            <DayPanel
              key={`${generatedTrip.id || generatedTrip.tripName}-${day.dayNumber}`}
              day={day}
              alternativesByActivity={{}}
              onSwap={() => {}}
              onApplyAlternative={() => {}}
              enableSwap={false}
            />
          ))}

          {saveSuccess ? <p className="success-message">{saveSuccess}</p> : null}
          <ErrorMessage message={saveError} />
        </section>
      ) : null}
    </section>
  );
}

export default PlanPage;
