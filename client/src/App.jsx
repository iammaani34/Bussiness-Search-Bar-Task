import { useState } from "react";
// import axios from 'axios';
import "./App.css";

// Define your API base URL here
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearch = async (query) => {
    if (query.length < 3) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      // const response = await axios.get(`http://localhost:5000/api/search/${encodeURIComponent(query)}`);
      // Correct API call using native fetch (which is what you intended):
      const response = await fetch(
        `${API_BASE_URL}/api/search/${encodeURIComponent(query)}`
      );
      const data = await response.json();
      setSearchResults(data.results || []);
      setShowDropdown(true);
    } catch (err) {
      setError("Failed to fetch results. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    handleSearch(value);
  };

  const handleSelectResult = (result) => {
    setSearchQuery(result.name);
    setShowDropdown(false);
  };

  return (
    <div className="container">
      <div className="content">
        <div className="header">
          <h1>Business Information</h1>
          <p>Search for the business you want a report on</p>
        </div>

        <div className="search-box">
          <label htmlFor="business-name">Business Name *</label>

          <div className="input-wrapper">
            <svg
              className="search-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>

            <input
              id="business-name"
              type="text"
              value={searchQuery}
              onChange={handleInputChange}
              placeholder="Type at least 3 characters to search..."
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            />

            {loading && <div className="spinner"></div>}

            {showDropdown && searchResults.length > 0 && (
              <div className="dropdown">
                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    className="dropdown-item"
                    onClick={() => handleSelectResult(result)}
                  >
                    <div className="result-info">
                      <div className="result-name">{result.name}</div>
                      <div className="result-details">
                        <span>{result.type}</span>
                        <span>{result.state}</span>
                      </div>
                    </div>
                    <div className="badge">Sunbiz FL</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && <div className="error">{error}</div>}
        </div>
      </div>
    </div>
  );
}

export default App;
