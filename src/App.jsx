import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import PlanPage from "./pages/PlanPage";
import TripsPage from "./pages/TripsPage";
import TripDetailPage from "./pages/TripDetailPage";
import { getTrips } from "./services/api";

function App() {
  const [tripCount, setTripCount] = useState(0);
  const [tripCountLoading, setTripCountLoading] = useState(true);
  const [tripCountError, setTripCountError] = useState("");

  useEffect(() => {
    async function fetchTripCount() {
      try {
        setTripCountLoading(true);
        setTripCountError("");
        const trips = await getTrips();
        setTripCount(Array.isArray(trips) ? trips.length : 0);
      } catch (error) {
        setTripCountError(error.message);
      } finally {
        setTripCountLoading(false);
      }
    }

    fetchTripCount();
  }, []);

  return (
    <div className="app-shell">
      <NavBar />
      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage tripCount={tripCount} loading={tripCountLoading} error={tripCountError} />}
          />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/trips/:id" element={<TripDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
