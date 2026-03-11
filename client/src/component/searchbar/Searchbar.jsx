import { useState } from "react";
import "./Searchbar.scss";

const types = ["For Rent", "For Sale"];

function Searchbar() {
  const [query, setQuery] = useState({
    type: "For Rent",
    location: "",
    minPrice: 0,
    maxPrice: 0,
  });
  const switchType = (val) => {
    setQuery((prev) => ({ ...prev, type: val }));
  };
  return (
    <div className="searchbar">
      <div className="type">
        {types.map((type) => (
          <button
            key={type}
            className={query.type === type ? "active" : ""}
            onClick={() => switchType(type)}
          >
            {type}
          </button>
        ))}
      </div>
      <form action="">
        <div className="inputs">
          <input
            type="text"
            name="location"
            placeholder="City, Address"
            className="location"
          />
          <input
            type="number"
            name="minPrice"
            min={100}
            max={20000000}
            placeholder="Min Price"
          />
          <input
            type="number"
            name="maxPrice"
            min={25000}
            max={20000000}
            placeholder="Max Price"
          />
        </div>
        <div className="button">
          <button>
            {/* <SearchIcon /> */}
            <span>Search</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default Searchbar;
