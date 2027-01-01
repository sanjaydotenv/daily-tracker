import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router";

import { Flame, Star, Trophy, RefreshCw } from "lucide-react";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import CheckInCard from "../components/CheckInCard";
import Leaderboard from "../components/Leaderboard";

import API from "../services/api";

function Dashboard({ theme, setTheme }) {
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);

  const [checkedInToday, setCheckedInToday] = useState(false);
  const [today, setToday] = useState("");

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [error, setError] = useState("");

  // FETCH DASHBOARD DATA

  const fetchDashboard = useCallback(async () => {
    try {
      setError("");

      const [profileResponse, leaderboardResponse] =
        await Promise.all([
          API.get(`/users/${userId}`),
          API.get("/users/leaderboard/top"),
        ]);

      setUser(profileResponse.data.user);

      setCheckedInToday(
        profileResponse.data.checkedInToday
      );

      setToday(profileResponse.data.today);

      setLeaderboard(
        leaderboardResponse.data.leaderboard
      );

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load dashboard."
      );
    } finally {
      setPageLoading(false);
    }
  }, [userId]);

  // INITIAL LOAD

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    fetchDashboard();

  }, [userId, navigate, fetchDashboard]);

  // DAILY CHECK-IN

  const handleCheckIn = async () => {
    if (loading || checkedInToday) return;

    try {
      setLoading(true);
      setError("");

      await API.post(`/users/${userId}/check-in`);

      await fetchDashboard();

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Check-in failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOADING SCREEN

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />

          <p className="text-muted text-sm mt-5">
            Loading your progress...
          </p>

        </div>

      </div>
    );
  }

  // USER NOT FOUND

  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-5">

        <div className="text-center">

          <h2 className="text-2xl font-bold">
            Account not found
          </h2>

          <p className="text-muted mt-3">
            {error || "Please create your account again."}
          </p>

          <button
            onClick={() => {
              localStorage.removeItem("userId");
              navigate("/");
            }}
            className="bg-primary text-white px-6 py-3 rounded-xl mt-6"
          >
            Create Account
          </button>

        </div>

      </div>
    );
  }

  // CURRENT RANK

  const currentRank =
    leaderboard.findIndex(
      (item) => item._id === userId
    ) + 1;

  return (
    <main className="min-h-screen bg-bg text-text pb-12">

      <div className="max-w-[1400px] w-[94%] mx-auto">

        {/* NAVBAR */}

        <div className="pt-5">
          <Navbar
            theme={theme}
            setTheme={setTheme}
          />
        </div>

        {/* HEADER */}

        <section className="mt-12 flex flex-wrap justify-between items-end gap-5">

          <div>

            <p className="text-xs uppercase tracking-[3px] font-bold text-primary mb-3">
              Your Daily Discipline
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Welcome back, {user.name}.
            </h1>

            <p className="text-muted mt-3 text-sm sm:text-base">
              Every day is another opportunity to improve.
            </p>

          </div>

          <button
            onClick={fetchDashboard}
            className="flex items-center gap-2 bg-surface border border-border rounded-xl px-4 py-3 text-sm font-semibold hover:bg-surface-secondary transition"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

        </section>

        {/* ERROR */}

        {error && (
          <div className="mt-6 bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* DASHBOARD GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_370px] gap-6 mt-10">

          {/* LEFT SIDE */}

          <section>

            {/* STATS */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              <StatsCard
                icon={Flame}
                title="Current Streak"
                value={`${user.currentStreak} Days`}
                description="Consecutive days"
              />

              <StatsCard
                icon={Star}
                title="Total Points"
                value={user.totalPoints}
                description="Lifetime points"
              />

              <StatsCard
                icon={Trophy}
                title="Your Rank"
                value={currentRank ? `#${currentRank}` : "Top 20+"}
                description="Leaderboard position"
              />

            </div>

            {/* CHECK-IN */}

            <CheckInCard
              user={user}
              checkedInToday={checkedInToday}
              today={today}
              loading={loading}
              onCheckIn={handleCheckIn}
            />

            {/* DAILY PROGRESS */}

            <div className="bg-surface border border-border rounded-2xl p-6 mt-6">

              <div className="flex items-center justify-between">

                <div>
                  <h2 className="font-bold text-lg">
                    Today's Progress
                  </h2>

                  <p className="text-sm text-muted mt-1">
                    Your daily discipline status
                  </p>
                </div>

                <div
                  className={`text-xs font-bold px-3 py-2 rounded-full ${
                    checkedInToday
                      ? "bg-green-500/10 text-green-600"
                      : "bg-orange-500/10 text-orange-500"
                  }`}
                >
                  {checkedInToday ? "COMPLETED" : "PENDING"}
                </div>

              </div>

              <div className="w-full h-3 rounded-full bg-surface-secondary mt-6 overflow-hidden">

                <div
                  className="h-full rounded-full bg-primary transition-all duration-700"
                  style={{
                    width: checkedInToday ? "100%" : "0%",
                  }}
                />

              </div>

              <div className="flex justify-between text-xs text-muted mt-3">

                <span>Daily goal</span>

                <span>
                  {checkedInToday ? "10 / 10 Points" : "0 / 10 Points"}
                </span>

              </div>

            </div>

          </section>

          {/* RIGHT SIDE */}

          <aside>

            <Leaderboard
              users={leaderboard}
              currentUserId={userId}
            />

          </aside>

        </div>

        {/* FOOTER */}

        <footer className="text-center text-xs text-muted mt-14">
          Discipline is not a destination. It's a lifestyle.
        </footer>

      </div>

    </main>
  );
}

export default Dashboard;