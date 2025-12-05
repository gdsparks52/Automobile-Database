import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./AddCar.css";

const AddCar = () => {
  // Track all existing inputs
  const [formData, setFormData] = useState({
    year: "",
    make: "",
    model: "",
    color: "",
    transmission: "",
    engine: "",
    vin: "",
    price: "",
  });

  // Inline status message (success/error)
  const [status, setStatus] = useState<string | null>(null);

  // Keep your inputs as-is but wire them to state
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit to backend – appends to DB via POST /api/cars
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const res = await fetch("http://localhost:5000/api/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          VIN: formData.vin,
          year: Number(formData.year),
          make: formData.make,
          model: formData.model,
          color: formData.color,
          transmission: formData.transmission, // kept since it's in your form
          engine_type: formData.engine,
          price: Number(formData.price),
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to add car");
      }

      setStatus("Car added successfully!");
      // Reset form to keep UX clean
      setFormData({
        year: "",
        make: "",
        model: "",
        color: "",
        transmission: "",
        engine: "",
        vin: "",
        price: "",
      });
    } catch (err: any) {
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div className="addcar">
      <Header />
      <main className="addcar-main">
        <div className="addcar-box">
          <h2 className="addcar-title">Add Car to Database</h2>

          <form className="addcar-form" onSubmit={handleSubmit}>
            <label>
              Year:
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="Enter year"
              />
            </label>

            <label>
              Make:
              <input
                type="text"
                name="make"
                value={formData.make}
                onChange={handleChange}
                placeholder="Enter car make"
              />
            </label>

            <label>
              Model:
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="Enter car model"
              />
            </label>

            <label>
              Color:
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="Enter color"
              />
            </label>

            <label>
              Transmission:
              <select name="transmission" value={formData.transmission} onChange={handleChange}>
                <option value="">Select transmission</option>
                <option value="">Transmission</option>
  <option value="Automatic">Automatic</option>
  <option value="Manual">Manual</option>
  <option value="CVT">CVT</option>
  <option value="Dual-Clutch">Dual-Clutch</option>
              </select>
            </label>

            <label>
              Engine:
              <select name="engine" value={formData.engine} onChange={handleChange}>
                <option value="">Engine</option>
  <option value="I4">I4</option>
  <option value="V6">V6</option>
  <option value="V8">V8</option>
  <option value="V10">V10</option>
  <option value="V12">V12</option>
  <option value="Electric">Electric</option>
  <option value="Hybrid">Hybrid</option>
  <option value="Diesel">Diesel</option>
  <option value="Rotary">Rotary</option>
  <option value="Other">Other</option>
              </select>
            </label>

            <label>
              VIN:
              <input
                type="text"
                name="vin"
                value={formData.vin}
                onChange={handleChange}
                placeholder="Enter VIN"
              />
            </label>

            <label>
              Price:
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
              />
            </label>

            {/* Your existing button kept exactly as-is */}
            <button type="submit" className="addcar-btn">Add Car</button>
          </form>

          {status && <p className="addcar-status">{status}</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AddCar;
