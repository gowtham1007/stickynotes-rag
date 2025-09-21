// import React from 'react';

// function CategoryFilter({ category, onChange, notes }) {
//   const categories = Array.from(new Set(notes.map(note => note.category).filter(Boolean)));
//   return (
//     <select className="category-filter" value={category} onChange={e => onChange(e.target.value)}>
//       <option value="">All Categories</option>
//       {categories.map(cat => (
//         <option key={cat} value={cat}>{cat}</option>
//       ))}
//     </select>
//   );
// }

// export default CategoryFilter;


import React from "react";

const categoryColors = {
  Work: "#1976d2",
  Personal: "#ef5350",
  Ideas: "#ffb300",
  Important: "#6a1b9a",
  Miscellaneous: "#00897b",
  "": "#b0bec5",
};

function CategoryFilter({ category, onChange, notes }) {
  const categories = Array.from(
    new Set(notes.map((note) => note.category).filter(Boolean))
  );

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">
        <label htmlFor="categorySelect" className="form-label fw-bold">
          📂 Filter by Category
        </label>
        <select
          className="form-select form-select-lg mb-2"
          id="categorySelect"
          value={category}
          onChange={(e) => onChange(e.target.value)}
          style={{
            borderLeft: `6px solid ${
              categoryColors[category] || "#b0bec5"
            }`,
          }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option
              key={cat}
              value={cat}
              style={{
                color: categoryColors[cat] || "#000",
                fontWeight: "500",
              }}
            >
              {cat}
            </option>
          ))}
        </select>

        {category && (
          <span
            className="badge px-3 py-2"
            style={{
              backgroundColor: categoryColors[category] || "#b0bec5",
              color: "white",
            }}
          >
            {category}
          </span>
        )}
      </div>
    </div>
  );
}

export default CategoryFilter;
