import React, { useState, useEffect } from 'react';
import NotesGrid from './components/NotesGrid';
import NoteForm from './components/NoteForm';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import { getNotes, addNote, updateNote, deleteNote } from './services/notesService';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const notesData = await getNotes();
      setNotes(notesData);
    };
    fetchData();
  }, []);

  const handleAdd = async (note) => {
    try {
      console.log('Adding note:', note);
      const newNote = await addNote(note);
      console.log('New note returned:', newNote);
      if (newNote) {
        setNotes(prevNotes => [newNote, ...prevNotes]);
        setError('');
      } else {
        setError('Failed to add note (no data returned).');
      }
    } catch (err) {
      setError('Error adding note.');
      console.error('Error in handleAdd:', err);
    }
  };

  const handleUpdate = async (id, updatedNote) => {
    try {
      const updated = await updateNote(id, updatedNote);
      if (updated) {
        setNotes(notes.map(n => (n.id === id ? updated : n)));
        setError('');
      }
    } catch (err) {
      setError('Error updating note.');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const success = await deleteNote(id);
      if (success) {
        setNotes(notes.filter(n => n.id !== id));
        setError('');
      }
    } catch (err) {
      setError('Error deleting note.');
      console.error(err);
    }
  };

  const filteredNotes = notes
    .filter(n => n.title.toLowerCase().includes(search.toLowerCase()))
    .filter(n => !category || n.category === category);

  return (
    <div className="container">
      <h1>Sticky Notes</h1>
      {error && <div className="error">{error}</div>}
      <NoteForm onAdd={handleAdd} />
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter category={category} onChange={setCategory} notes={notes} />
      <NotesGrid notes={filteredNotes} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}

export default App;
