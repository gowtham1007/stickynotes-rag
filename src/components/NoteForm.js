// import React, { useState } from "react";

// const predefinedCategories = [
//   "Work",
//   "Personal",
//   "Ideas",
//   "Important",
//   "Miscellaneous",
// ];

// function NoteForm({ onAdd }) {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [category, setCategory] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!title || !content) return;
//     onAdd({
//       title,
//       content,
//       category,
//     });
//     setTitle("");
//     setContent("");
//     setCategory("");
//   };

//   return (
//     <form className="note-form" onSubmit={handleSubmit}>
//       <input
//         placeholder="Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <textarea
//         placeholder="Content"
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//       />
//       <select
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//         className="note-form-select"
//       >
//         <option value="">Select category</option>
//         {predefinedCategories.map((cat) => (
//           <option key={cat} value={cat}>
//             {cat}
//           </option>
//         ))}
//       </select>
//       <button type="submit">Add Note</button>
//     </form>
//   );
// }

// export default NoteForm;


import React, { useState } from "react";

const predefinedCategories = [
  "Work",
  "Personal",
  "Ideas",
  "Important",
  "Miscellaneous",
];

const categoryColors = {
  Work: "#1976d2",
  Personal: "#ef5350",
  Ideas: "#ffb300",
  Important: "#6a1b9a",
  Miscellaneous: "#00897b",
  "": "#b0bec5",
};

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    onAdd({
      title,
      content,
      category,
    });
    setTitle("");
    setContent("");
    setCategory("");
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="card-title fw-bold mb-3">📝 Add a New Note</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Enter note content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                borderLeft: `6px solid ${
                  categoryColors[category] || "#b0bec5"
                }`,
              }}
            >
              <option value="">Select category</option>
              {predefinedCategories.map((cat) => (
                <option
                  key={cat}
                  value={cat}
                  style={{
                    color: categoryColors[cat],
                    fontWeight: "500",
                  }}
                >
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-bold">
            ➕ Add Note
          </button>
        </form>
      </div>
    </div>
  );
}

export default NoteForm;
