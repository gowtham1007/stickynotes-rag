// import React from 'react';

// function SearchBar({ value, onChange }) {
//   return (
//     <input
//       className="search-bar"
//       placeholder="Search notes by title..."
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//     />
//   );
// }

// export default SearchBar;

import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <div className="input-group mb-4 shadow-sm">
      <span
        className="input-group-text border-0 bg-primary text-white fw-bold"
        id="search-icon"
      >
        🔍
      </span>
      <input
        type="text"
        className="form-control border-0"
        placeholder="Search notes by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search notes"
        style={{
          backgroundColor: "#f8f9fa",
          fontWeight: "500",
        }}
      />
    </div>
  );
}

export default SearchBar;
