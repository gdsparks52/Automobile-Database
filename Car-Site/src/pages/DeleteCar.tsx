import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./DeleteCar.css";

const DeleteCar = () => {
  const [vin, setVin] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = vin.trim();
    if (!cleaned) {
      setStatus("Please enter a VIN.");
      return;
    }
    setStatus("Deleting...");

    try {
      const res = await fetch(`http://localhost:5000/api/cars/${encodeURIComponent(cleaned)}`, {
        method: "DELETE",
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setStatus(data?.error || `Error deleting VIN ${cleaned}`);
        return;
      }

      setStatus(data?.message || `Car with VIN ${cleaned} deleted successfully.`);
      setVin(""); // reset input
    } catch (err: any) {
      setStatus(`Network error: ${err.message}`);
    }
  };

  return (
    <div className="deletecar">
      <Header />
      <main className="deletecar-main">
        <div className="deletecar-box">
          <h2 className="deletecar-title">Delete Car from Database</h2>
          <form className="deletecar-form" onSubmit={handleSubmit}>
            <label>
              VIN:
              <input
                type="text"
                name="vin"
                value={vin}
                onChange={(e) => setVin(e.target.value)}
                placeholder="Enter VIN to delete"
              />
            </label>
            <button type="submit" className="deletecar-btn" disabled={!vin.trim()}>
              Delete Car
            </button>
          </form>
          {status && <p className="deletecar-status">{status}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DeleteCar;
