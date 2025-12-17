import { deliveryApi } from "../api/api";

function SendLocation() {
  const sendLocation = async () => {
    try {
      await deliveryApi.post("/location/update");
      alert("📦 Delivery started");
      window.location.reload(); // resets ETA
    } catch (error) {
    }
  };

  return (
    <div>
      <h2>🚴 DeliveryBoy</h2>
      <button onClick={sendLocation}>Update Location</button>
    </div>
  );
}

export default SendLocation;
