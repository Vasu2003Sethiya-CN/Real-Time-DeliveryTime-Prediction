import { useEffect, useState, useRef } from "react";
import { endUserApi } from "../api/api";

function LiveTrackingCard() {
  const [locations, setLocations] = useState([]);
  const [eta, setEta] = useState(10); // initial ETA in minutes
  const [lastUpdated, setLastUpdated] = useState(null);

  const intervalRef = useRef(null);

  const fetchLocations = async () => {
    try {
      const res = await endUserApi.get("/locations");
      setLocations(res.data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch locations every second
  useEffect(() => {
    fetchLocations();
    const poller = setInterval(fetchLocations, 1000);
    return () => clearInterval(poller);
  }, []);

  // ETA countdown logic
  useEffect(() => {
    if (locations.length === 0) return;

    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setEta((prev) => (prev > 0 ? prev - 1 : 0));
      }, 60000); // every 1 minute
    }

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [locations.length]);

  const currentLocation =
    locations.length > 0 ? locations[locations.length - 1] : "Waiting...";

  return (
    <div className="card">
      <h2>🚴 Delivery Partner</h2>

      <p>
        <strong>Status:</strong>{" "}
        {locations.length > 0 ? "On the way" : "Waiting for update"}
      </p>

      <p>
        <strong>📍 Current Location:</strong> {currentLocation}
      </p>

      <p>
        <strong>⏱ ETA:</strong> {eta} mins
      </p>

      {lastUpdated && (
        <p className="muted">
          Time: {lastUpdated.toLocaleTimeString()}
        </p>
      )}
    </div>
  );
}

export default LiveTrackingCard;
