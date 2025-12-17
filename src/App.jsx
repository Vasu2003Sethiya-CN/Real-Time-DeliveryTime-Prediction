import SendLocation from "./components/SendLocation";
import LiveTrackingCard from "./components/LiveTrackingCard";

function App() {
  return (
    <div className="container">
      <h1>📦 Real-Time Delivery Tracking</h1>

      <SendLocation />

      <LiveTrackingCard />
    </div>
  );
}

export default App;
