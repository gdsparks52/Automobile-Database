import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./ViewCars.css";

interface Car {
  vin: string;
  year: number;
  make: string;
  model: string;
  color: string;
  engine_type: string;
  transmission: string;
  price: number;
}

const ViewCars = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [filters, setFilters] = useState({
    year: "",
    make: "",
    model: "",
    color: "",
    transmission: "",
    engine_type: "",
    price: "",
  });

  // Fetch cars from API
useEffect(() => {
  const fetchCars = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/cars");
      if (!res.ok) throw new Error("Failed to fetch cars");
      const rawData = await res.json();
      console.log("Raw API data:", rawData); // 👀 check here
      setCars(rawData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchCars();
}, []);

  // Handle filter changes
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Apply filters
  const filteredCars = cars.filter((car) => {
    return (
      (filters.year === "" || car.year.toString().includes(filters.year)) &&
      (filters.make === "" || car.make.toLowerCase().includes(filters.make.toLowerCase())) &&
      (filters.model === "" || car.model.toLowerCase().includes(filters.model.toLowerCase())) &&
      (filters.color === "" || car.color.toLowerCase().includes(filters.color.toLowerCase())) &&
      (filters.transmission === "" || car.transmission === filters.transmission) &&
      (filters.engine_type === "" || car.engine_type === filters.engine_type) &&
      (filters.price === "" || car.price.toString().includes(filters.price))
    );
  });

  return (
    <div className="viewcars">
      <Header />
      <main className="viewcars-main">
        <div className="viewcars-box">
          <h2 className="viewcars-title">All Cars in Database</h2>

          {/* Filter bar */}
          <div className="viewcars-filters">
            <input type="number" name="year" placeholder="Year" value={filters.year} onChange={handleFilterChange} />
            <input type="text" name="make" placeholder="Make" value={filters.make} onChange={handleFilterChange} />
            <input type="text" name="model" placeholder="Model" value={filters.model} onChange={handleFilterChange} />
            <input type="text" name="color" placeholder="Color" value={filters.color} onChange={handleFilterChange} />

            <select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
  <option value="">Transmission</option>
  <option value="Automatic">Automatic</option>
  <option value="Manual">Manual</option>
  <option value="CVT">CVT</option>
  <option value="Dual-Clutch">Dual-Clutch</option>
</select>

<select name="engine_type" value={filters.engine_type} onChange={handleFilterChange}>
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


            <input type="number" name="price" placeholder="Price" value={filters.price} onChange={handleFilterChange} />
          </div>

          {/* Scrollable list */}
          <div className="viewcars-list">
            {loading && <div className="viewcars-item">Loading cars...</div>}
            {error && <div className="viewcars-item">Error: {error}</div>}
            {!loading && !error && filteredCars.length > 0 ? (
              filteredCars.map((car) => (
                <div key={car.vin} className="viewcars-item">
                  <p><strong>{car.year} {car.make} {car.model}</strong></p>
                  <p>Color: {car.color || "N/A"}</p>
                  <p>Transmission: {car.transmission || "N/A"}</p>
                  <p>Engine: {car.engine_type || "N/A"}</p>
                  <p>VIN: {car.vin}</p>
                  <p>Price: ${car.price}</p>
                </div>
              ))
            ) : (
              !loading && <div className="viewcars-item">No cars found</div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ViewCars;
