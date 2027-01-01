import { useState } from "react";
import { Link, useNavigate } from "react-router";

import {
  ArrowRight,
  Target,
  Flame,
  ShieldCheck,
} from "lucide-react";

import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await API.post("/users/register", {
        name: name.trim(),
      });

      const user = response.data.user;

      localStorage.setItem("userId", user._id);

      navigate("/dashboard");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg text-text">

      <div className="max-w-7xl mx-auto px-5 py-5 sm:px-8">

        <nav className="flex items-center justify-between">

          <h1 className="text-2xl font-black tracking-tighter">
            DISCIPLINE<span className="text-primary">.</span>
          </h1>

          <Link
            to="/login"
            className="text-sm font-semibold text-primary"
          >
            Login
          </Link>

        </nav>

        <section className="min-h-[85vh] flex items-center justify-center py-12">

          <div className="w-full max-w-md">

            <div className="bg-surface border border-border rounded-3xl p-7 sm:p-10 shadow-xl">

              <div className="w-14 h-14 bg-surface-secondary text-primary rounded-2xl flex items-center justify-center mb-8">
                <Target size={30} />
              </div>

              <span className="text-xs uppercase tracking-[3px] font-bold text-primary">
                Start Your Challenge
              </span>

              <h2 className="text-4xl font-bold leading-tight mt-4">

                Build better

                <br />

                <span className="font-serif italic text-primary font-normal">
                  habits daily.
                </span>

              </h2>

              <p className="text-muted text-sm leading-6 mt-5">
                No shortcuts. No excuses. Show up every day.
              </p>

              <form onSubmit={handleRegister} className="mt-9">

                <label className="block text-sm font-semibold mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  maxLength={30}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-4 outline-none focus:border-primary transition placeholder:text-muted"
                />

                {error && (
                  <p className="text-red-500 text-sm mt-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white rounded-xl py-4 mt-5 font-semibold flex items-center justify-center gap-3 hover:bg-primary-hover transition disabled:opacity-50"
                >
                  {loading ? "Creating Account..." : "Create Account"}

                  {!loading && <ArrowRight size={19} />}
                </button>

              </form>

              <div className="border-t border-border mt-8 pt-6 space-y-4">

                <div className="flex items-center gap-3 text-sm text-muted">
                  <Flame size={17} className="text-primary" />
                  Build your daily streak
                </div>

                <div className="flex items-center gap-3 text-sm text-muted">
                  <ShieldCheck size={17} className="text-primary" />
                  Earn 10 points every day
                </div>

              </div>

            </div>

            <p className="text-center text-sm text-muted mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-bold">
                Login
              </Link>
            </p>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Register;