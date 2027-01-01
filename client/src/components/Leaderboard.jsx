import { Trophy, Medal, Star, Flame } from "lucide-react";

function Leaderboard({ users, currentUserId }) {
  return (
    <div
      id="leaderboard"
      className="bg-surface border border-border rounded-2xl p-5 sm:p-6"
    >

      {/* Header */}

      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-xl font-bold text-text">
            Leaderboard
          </h2>

          <p className="text-xs text-muted mt-1">
            Top 20 disciplined people
          </p>
        </div>

        <div className="w-11 h-11 rounded-xl bg-surface-secondary text-primary flex items-center justify-center">
          <Trophy size={23} />
        </div>

      </div>

      {/* Users */}

      <div className="space-y-2">

        {users.length === 0 ? (
          <p className="text-center text-muted py-8 text-sm">
            No participants yet.
          </p>
        ) : (

          users.map((user, index) => {

            const isMe = user._id === currentUserId;

            return (
              <div
                key={user._id}
                className={`flex items-center justify-between gap-3 p-3 rounded-xl transition ${
                  isMe
                    ? "bg-surface-secondary border border-primary/20"
                    : "hover:bg-surface-secondary"
                }`}
              >

                {/* User Info */}

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-6 text-center shrink-0">

                    {index === 0 ? (
                      <Trophy size={19} className="text-yellow-500" />
                    ) : index === 1 ? (
                      <Medal size={19} className="text-gray-400" />
                    ) : index === 2 ? (
                      <Medal size={19} className="text-amber-700" />
                    ) : (
                      <span className="text-sm text-muted font-bold">
                        {index + 1}
                      </span>
                    )}

                  </div>

                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">

                    <p className="text-sm font-semibold text-text truncate">
                      {user.name}

                      {isMe && (
                        <span className="text-xs text-primary ml-1">
                          (You)
                        </span>
                      )}
                    </p>

                    <div className="flex items-center gap-1 mt-1">
                      <Flame size={12} className="text-orange-500" />

                      <span className="text-xs text-muted">
                        Day {user.currentStreak}
                      </span>
                    </div>

                  </div>

                </div>

                {/* Points */}

                <div className="flex items-center gap-1 shrink-0">
                  <Star size={14} className="text-primary" />

                  <span className="text-sm font-bold text-text">
                    {user.totalPoints}
                  </span>
                </div>

              </div>
            );
          })

        )}

      </div>

      <div className="border-t border-border mt-5 pt-4 text-center">
        <p className="text-xs text-muted">
          Consistency is the real competition.
        </p>
      </div>

    </div>
  );
}

export default Leaderboard;