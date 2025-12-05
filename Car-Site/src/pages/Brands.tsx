import { useState, useEffect } from "react";
import { getBrands, saveBrand } from "../api";
import type { Brand } from "../api";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Brands.css";

const Brands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandName, setBrandName] = useState("");
  const [hq, setHQ] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    refreshBrands();
  }, []);

  const refreshBrands = async () => {
    try {
      const data = await getBrands();
      setBrands(data);
    } catch (err: any) {
      setStatus("Failed to load brands: " + err.message);
    }
  };

  const handleSave = async () => {
    if (!brandName.trim() || !hq.trim()) {
      setStatus("Please enter both Brand and HQ.");
      return;
    }
    setStatus("Saving...");
    try {
      await saveBrand(brandName, hq);
      setStatus(`Brand '${brandName}' saved.`);
      setBrandName("");
      setHQ("");
      refreshBrands();
    } catch (err: any) {
      setStatus("Error: " + err.message);
    }
  };

return (
  <div className="brandmanager">
    <Header />
    <main className="brandmanager-main">
      <div className="brandmanager-box">
        <h2 className="brandmanager-title">Manage Brands</h2>

        <div className="brandmanager-content-horizontal">
          {/* Form box on the left */}
          <div className="brandmanager-form-box">
            <h3>Add or Update Brand</h3>
            <div className="brandmanager-form">
              <label>
                Brand:
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Enter brand name"
                />
              </label>
              <label>
                HQ:
                <input
                  type="text"
                  value={hq}
                  onChange={(e) => setHQ(e.target.value)}
                  placeholder="Enter HQ"
                />
              </label>
              <button
                onClick={handleSave}
                disabled={!brandName.trim() || !hq.trim()}
                className="brandmanager-btn"
              >
                Save Brand
              </button>
              {status && <p className="brandmanager-status">{status}</p>}
            </div>
          </div>

          {/* Brand list box on the right */}
          <div className="brandmanager-list-box">
            <h3>All Brands</h3>
            <div className="brandmanager-scroll">
  {brands.length === 0 ? (
    <p>No brands found.</p>
  ) : (
    [...brands] // copy to avoid mutating state
      .sort((a, b) => a.id - b.id) // sort ascending by ID
      .map((b) => (
        <div key={b.id} className="brandmanager-item">
          <strong>{b.name}</strong> (ID: {b.id}) — HQ: {b.hq || "Unknown"}
        </div>
      ))
  )}
</div>

          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

};
export default Brands;
