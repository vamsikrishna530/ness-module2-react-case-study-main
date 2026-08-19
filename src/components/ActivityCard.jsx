import { useState } from "react";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

function ActivityCard({ activity, alternativesState, onSwap, onApplyAlternative, enableSwap = true }) {
  const [reason, setReason] = useState("");

  const alternatives = alternativesState?.data?.alternatives || [];
  const isLoading = alternativesState?.loading;
  const error = alternativesState?.error;

  return (
    <article className="activity-card">
      <h5>{activity.name}</h5>
      <p>{activity.description}</p>
      <div className="activity-card__meta-row">
        <span>{activity.durationHours}h</span>
        <span>{activity.category}</span>
        <span>{activity.estimatedCost ? `${activity.estimatedCost}` : "N/A"}</span>
      </div>

      {enableSwap ? (
      <div className="activity-card__swap">
        <label className="field">
          <span>Reason for swapping (optional)</span>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Too crowded, prefer outdoors..."
            disabled={isLoading}
          />
        </label>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => onSwap(activity.activityId, reason)}
          disabled={isLoading}
        >
          Swap this activity
        </button>

        {isLoading ? <Loader message="Finding alternatives..." small /> : null}
        <ErrorMessage message={error} />

        {alternatives.length ? (
          <div className="alternatives-list">
            {alternatives.map((alternative) => (
              <div className="alternative-item" key={alternative.name}>
                <div>
                  <h6>{alternative.name}</h6>
                  <p>{alternative.description}</p>
                </div>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => onApplyAlternative(activity.activityId, alternative)}
                >
                  Use This
                </button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      ) : null}
    </article>
  );
}

export default ActivityCard;
