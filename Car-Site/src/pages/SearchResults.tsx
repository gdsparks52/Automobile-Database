import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./SearchResults.css";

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

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:5000/api/cars${location.search}`);
        if (!res.ok) throw new Error("Failed to fetch cars");
        const rawData = await res.json();
        setCars(Array.isArray(rawData) ? rawData : rawData.cars || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, [location.search]);

  return (
    <div className="searchresults">
      <Header />
      <main className="searchresults-main">
        <div className="searchresults-box">
          <h2 className="searchresults-title">Search Results</h2>

          {loading && <p>Loading cars...</p>}
          {error && <p>Error: {error}</p>}

          {!loading && !error && cars.length > 0 ? (
            <div className="searchresults-list">
              {cars.map((car) => (
                <div key={car.vin} className="searchresults-item">
                  <p><strong>{car.year} {car.make} {car.model}</strong></p>
                  <p>VIN: {car.vin}</p>
                  <p>Color: {car.color}</p>
                  <p>Transmission: {car.transmission}</p>
                  <p>Engine: {car.engine_type}</p>
                  <p>Price: ${car.price}</p>
                </div>
              ))}
            </div>
          ) : (
            !loading && !error && <p>No cars found</p>
          )}

          {/* Back button */}
            <div className="searchresults-back">
            <button className="searchcar-btn" onClick={() => navigate("/search")}>
                Back to Search
            </button>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SearchResults;
