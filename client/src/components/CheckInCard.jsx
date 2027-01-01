import { Check, Flame, CalendarDays, Star } from "lucide-react";

function CheckInCard({
  user,
  checkedInToday,
  today,
  loading,
  onCheckIn,
}) {
  const streak = user?.currentStreak || 0;

  const displayDay = checkedInToday
    ? streak
    : streak + 1;

  const formattedDate = today
    ? new Date(`${today}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="bg-surface border border-border rounded-2xl p-5 sm:p-7 mt-6">

      {/* Header */}

      <div className="flex justify-between items-center gap-3">

        <div>
          <div className="flex items-center gap-2">
            <CalendarDays size={21} className="text-primary" />

            <h2 className="text-xl font-bold text-text">
              Daily Check-in
            </h2>
          </div>

          <p className="text-sm text-muted mt-2">
            {formattedDate}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-surface-secondary text-primary rounded-full px-3 py-2 text-sm font-bold">
          <Star size={16} />
          +10 Points
        </div>

      </div>

      {/* Check-in Circle */}

      <div className="flex flex-col items-center py-10">

        <div className="relative">

          {!checkedInToday && !loading && (
            <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
          )}

          <button
            disabled={checkedInToday || loading}
            onClick={onCheckIn}
            className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-[3px] flex items-center justify-center transition-all duration-300 ${
              checkedInToday
                ? "bg-primary text-white border-primary"
                : "bg-surface-secondary text-primary border-primary hover:bg-primary hover:text-white hover:scale-105"
            }`}
          >
            {checkedInToday ? (
              <Check size={48} strokeWidth={3} />
            ) : (
              <Flame size={45} />
            )}
          </button>

        </div>

        <h3 className="text-xl font-bold text-text mt-7">
          {checkedInToday
            ? "Day Completed!"
            : `Day ${displayDay}`}
        </h3>

        <p className="text-sm text-muted mt-2 text-center">
          {checkedInToday
            ? "You showed up today. See you tomorrow!"
            : "One click today keeps your discipline alive."}
        </p>

        <button
          onClick={onCheckIn}
          disabled={checkedInToday || loading}
          className="mt-6 bg-primary text-white px-7 py-3 rounded-xl font-semibold hover:bg-primary-hover transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? "Checking in..."
            : checkedInToday
              ? "Completed ✓"
              : "Complete Today's Check-in"}
        </button>

      </div>

      {/* Bottom Information */}

      <div className="grid grid-cols-2 gap-3">

        <div className="bg-surface-secondary rounded-xl p-4">
          <p className="text-xs text-muted">
            Current Streak
          </p>

          <h3 className="text-xl font-bold text-text mt-1">
            {streak} Days
          </h3>
        </div>

        <div className="bg-surface-secondary rounded-xl p-4">
          <p className="text-xs text-muted">
            Next Day
          </p>

          <h3 className="text-xl font-bold text-text mt-1">
            Day {checkedInToday ? streak + 1 : displayDay}
          </h3>
        </div>

      </div>

    </div>
  );
}

export default CheckInCard;