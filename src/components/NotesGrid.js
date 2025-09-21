// import React from 'react';
// import NoteCard from './NoteCard';

// function NotesGrid({ notes, onUpdate, onDelete }) {
//   return (
//     <div className="notes-grid">
//       {notes.map((note) => (
//         <NoteCard key={note.id} note={note} onUpdate={onUpdate} onDelete={onDelete} />
//       ))}
//     </div>
//   );
// }

// export default NotesGrid;


import React from "react";
import NoteCard from "./NoteCard";

function NotesGrid({ notes, onUpdate, onDelete }) {
  return (
    <div className="container mt-3">
      <div className="row g-3">
        {notes.length === 0 ? (
          <div className="col-12 text-center text-muted py-5">
            <h5>📭 No notes yet</h5>
            <p className="mb-0">Start adding notes to see them here.</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <NoteCard
                note={note}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default NotesGrid;
