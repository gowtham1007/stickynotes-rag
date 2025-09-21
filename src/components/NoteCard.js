// import React, { useState } from 'react';

// const predefinedCategories = ['Work', 'Personal', 'Ideas', 'Important', 'Miscellaneous'];
// const categoryColors = {
//   Work: '#1976d2',
//   Personal: '#ef5350',
//   Ideas: '#ffb300',
//   Important: '#6a1b9a',
//   Miscellaneous: '#00897b',
//   '': '#b0bec5',
// };

// function NoteCard({ note, onUpdate, onDelete }) {
//   const [edit, setEdit] = useState(false);
//   const [title, setTitle] = useState(note.title);
//   const [content, setContent] = useState(note.content);
//   const [category, setCategory] = useState(note.category || '');

//   const handleSave = () => {
//     onUpdate(note.id, { title, content, category });
//     setEdit(false);
//   };

//   return (
//     <div
//       className="note-card"
//       style={{ backgroundColor: `${categoryColors[category] || '#eceff1'}22` }}
//     >
//       {edit ? (
//         <>
//           <input
//             className="edit-input"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             placeholder="Edit title"
//           />
//           <textarea
//             className="edit-textarea"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             placeholder="Edit content"
//           />
//           <select
//             className="edit-input"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//           >
//             <option value="">Select category</option>
//             {predefinedCategories.map((cat) => (
//               <option key={cat} value={cat}>{cat}</option>
//             ))}
//           </select>
//           <button onClick={handleSave}>Save</button>
//         </>
//       ) : (
//         <>
//           <h2>{title}</h2>
//           <p>{content.length > 100 ? content.slice(0, 100) + '...' : content}</p>
//           <span
//             className="category"
//             style={{ backgroundColor: categoryColors[category] || '#b0bec5' }}
//           >
//             {category || 'Uncategorized'}
//           </span>
//           <div className="actions">
//             <button onClick={() => setEdit(true)}>Edit</button>
//             <button onClick={() => onDelete(note.id)}>Delete</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default NoteCard;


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

function NoteCard({ note, onUpdate, onDelete }) {
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [category, setCategory] = useState(note.category || "");

  const handleSave = () => {
    onUpdate(note.id, { title, content, category });
    setEdit(false);
  };

  return (
    <div
      className="card shadow-sm border-0 mb-3"
      style={{
        backgroundColor: `${categoryColors[category] || "#eceff1"}22`,
        borderLeft: `6px solid ${categoryColors[category] || "#b0bec5"}`,
      }}
    >
      <div className="card-body">
        {edit ? (
          <>
            <input
              type="text"
              className="form-control mb-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Edit title"
            />
            <textarea
              className="form-control mb-2"
              rows="3"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Edit content"
            />
            <select
              className="form-select mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select category</option>
              {predefinedCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <div className="d-flex gap-2">
              <button className="btn btn-success btn-sm" onClick={handleSave}>
                💾 Save
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setEdit(false)}
              >
                ❌ Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h5 className="card-title fw-bold mb-2">{title}</h5>
            <p className="card-text text-muted">
              {content.length > 100
                ? content.slice(0, 100) + "..."
                : content || "No content"}
            </p>
            <span
              className="badge px-3 py-2 mb-3"
              style={{
                backgroundColor: categoryColors[category] || "#b0bec5",
                color: "white",
              }}
            >
              {category || "Uncategorized"}
            </span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => setEdit(true)}
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onDelete(note.id)}
              >
                🗑️ Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default NoteCard;
