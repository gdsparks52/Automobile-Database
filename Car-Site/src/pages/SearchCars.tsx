import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./SearchCars.css";

const SearchCars = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    vin: "",
    year: "",
    make: "",
    model: "",
    color: "",
    transmission: "",
    engine_type: "",
    price: "",
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) query.append(key, value);
    });

    // Navigate to results page with query params
    navigate(`/results?${query.toString()}`);
  };

  return (
    <div className="searchcar">
      <Header />
      <main className="searchcar-main">
        <div className="searchcar-box">
          <h2 className="searchcar-title">Search Car Database</h2>
          <form className="searchcar-form" onSubmit={handleSubmit}>
            <label>VIN<input type="text" name="vin" value={filters.vin} onChange={handleFilterChange} /></label>
            <label>Year<input type="number" name="year" value={filters.year} onChange={handleFilterChange} /></label>
            <label>Make<input type="text" name="make" value={filters.make} onChange={handleFilterChange} /></label>
            <label>Model<input type="text" name="model" value={filters.model} onChange={handleFilterChange} /></label>
            <label>Color<input type="text" name="color" value={filters.color} onChange={handleFilterChange} /></label>

            <label>Transmission
              <select name="transmission" value={filters.transmission} onChange={handleFilterChange}>
                <option value="">Transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="CVT">CVT</option>
                <option value="Dual-Clutch">Dual-Clutch</option>
              </select>
            </label>

            <label>Engine
              <select name="engine_type" value={filters.engine_type} onChange={handleFilterChange}>
                <option value="">Engine</option>
                <option value="I4">I4</option>
                <option value="V6">V6</option>
                <option value="V8">V8</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Diesel">Diesel</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>Price<input type="number" name="price" value={filters.price} onChange={handleFilterChange} /></label>

            <button type="submit" className="searchcar-btn">Search</button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SearchCars;
