const INTERESTS = [
  "nature",
  "food",
  "culture",
  "adventure",
  "history",
  "wildlife",
  "shopping",
  "nightlife",
  "wellness",
];

function InterestSelector({ selectedInterests, onChange, error }) {
  function toggleInterest(value) {
    if (selectedInterests.includes(value)) {
      onChange(selectedInterests.filter((item) => item !== value));
      return;
    }

    onChange([...selectedInterests, value]);
  }

  return (
    <fieldset className="field fieldset">
      <legend>Interests</legend>
      <div className="interest-grid">
        {INTERESTS.map((interest) => (
          <label key={interest} className="interest-option">
            <input
              type="checkbox"
              checked={selectedInterests.includes(interest)}
              onChange={() => toggleInterest(interest)}
            />
            <span>{interest}</span>
          </label>
        ))}
      </div>
      {error ? <p className="field-error">{error}</p> : null}
    </fieldset>
  );
}

export default InterestSelector;
