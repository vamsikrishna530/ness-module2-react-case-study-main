import { useMemo, useState } from "react";
import InterestSelector from "./InterestSelector";

const initialValues = {
  destination: "",
  days: 4,
  budgetLevel: "MID_RANGE",
  pace: "BALANCED",
  travellers: 2,
  interests: [],
};

function validate(values) {
  const errors = {};

  if (!values.destination) {
    errors.destination = "Please choose a destination.";
  }

  const days = Number(values.days);
  if (Number.isNaN(days) || days < 1 || days > 14) {
    errors.days = "Days must be between 1 and 14.";
  }

  const travellers = Number(values.travellers);
  if (Number.isNaN(travellers) || travellers < 1 || travellers > 10) {
    errors.travellers = "Travellers must be between 1 and 10.";
  }

  if (!values.interests.length) {
    errors.interests = "Select at least one interest.";
  }

  return errors;
}

function TripForm({ destinations, loading, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const destinationOptions = useMemo(() => {
    if (!Array.isArray(destinations)) {
      return [];
    }

    return destinations.map((item) => {
      if (typeof item === "string") {
        return { label: item, value: item };
      }

      return {
        label: item.name || item.destination || String(item.id || "Unknown"),
        value: item.name || item.destination || String(item.id || ""),
      };
    });
  }, [destinations]);

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formErrors = validate(values);

    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      return;
    }

    onSubmit({
      ...values,
      days: Number(values.days),
      travellers: Number(values.travellers),
    });
  }

  return (
    <form className="planner-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Destination</span>
          <select
            value={values.destination}
            onChange={(e) => updateField("destination", e.target.value)}
            disabled={loading}
          >
            <option value="">Select destination</option>
            {destinationOptions.map((destination) => (
              <option key={destination.value} value={destination.value}>
                {destination.label}
              </option>
            ))}
          </select>
          {errors.destination ? <p className="field-error">{errors.destination}</p> : null}
        </label>

        <label className="field">
          <span>Days</span>
          <input
            type="number"
            min="1"
            max="14"
            value={values.days}
            onChange={(e) => updateField("days", e.target.value)}
            disabled={loading}
          />
          {errors.days ? <p className="field-error">{errors.days}</p> : null}
        </label>

        <label className="field">
          <span>Budget</span>
          <select
            value={values.budgetLevel}
            onChange={(e) => updateField("budgetLevel", e.target.value)}
            disabled={loading}
          >
            <option value="BUDGET">Budget</option>
            <option value="MID_RANGE">Mid Range</option>
            <option value="LUXURY">Luxury</option>
          </select>
        </label>

        <label className="field">
          <span>Pace</span>
          <select value={values.pace} onChange={(e) => updateField("pace", e.target.value)} disabled={loading}>
            <option value="RELAXED">Relaxed</option>
            <option value="BALANCED">Balanced</option>
            <option value="PACKED">Packed</option>
          </select>
        </label>

        <label className="field">
          <span>Travellers</span>
          <input
            type="number"
            min="1"
            max="10"
            value={values.travellers}
            onChange={(e) => updateField("travellers", e.target.value)}
            disabled={loading}
          />
          {errors.travellers ? <p className="field-error">{errors.travellers}</p> : null}
        </label>
      </div>

      <InterestSelector
        selectedInterests={values.interests}
        onChange={(next) => updateField("interests", next)}
        error={errors.interests}
      />

      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? "Planning your trip... this can take up to 15 seconds" : "Generate Itinerary"}
      </button>
    </form>
  );
}

export default TripForm;
