import { useEffect, useState } from "react";
import { endUserApi } from "../api/api";

function LocationList() {

  const [locations, setLocations] = useState([]);

  const fetchLocations = async () => {
    try {
      const response = await endUserApi.get("/locations");
      setLocations(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLocations();
    const interval = setInterval(fetchLocations, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>📍 EndUser Service</h2>

      {locations.length === 0 ? (
        <p>No location updates yet</p>
      ) : (
        <ul>
          {locations.map((loc, index) => (
            <li key={index}>{loc}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LocationList;
