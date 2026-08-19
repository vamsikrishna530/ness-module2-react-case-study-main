import ActivityCard from "./ActivityCard";

const TIME_BLOCKS = ["MORNING", "AFTERNOON", "EVENING"];

function DayPanel({ day, alternativesByActivity, onSwap, onApplyAlternative, enableSwap = true }) {
  return (
    <section className="day-panel">
      <h4>
        Day {day.dayNumber}: {day.title}
      </h4>

      {TIME_BLOCKS.map((block) => {
        const activities = day.activities.filter((activity) => activity.timeOfDay === block);

        if (!activities.length) {
          return null;
        }

        return (
          <div className="time-block" key={block}>
            <h5 className="time-block__heading">{block}</h5>
            <div className="activity-grid">
              {activities.map((activity) => (
                <ActivityCard
                  key={activity.activityId}
                  activity={activity}
                  alternativesState={alternativesByActivity[activity.activityId]}
                  onSwap={onSwap}
                  onApplyAlternative={onApplyAlternative}
                  enableSwap={enableSwap}
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default DayPanel;
