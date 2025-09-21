import { supabase } from '../supabaseClient';

export const getNotes = async () => {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
  return data;
};

export const addNote = async (note) => {
  const { data, error } = await supabase
    .from('notes')
    .insert([note])
    .select();
  if (error) {
    console.error('Error adding note:', error.message || error);
    return null;
  }
  if (!data || data.length === 0) {
    console.error('No data returned from insert');
    return null;
  }
  return data[0];
};

export const updateNote = async (id, updatedNote) => {
  const { data, error } = await supabase
    .from('notes')
    .update(updatedNote)
    .eq('id', id)
    .select();
  if (error) {
    console.error('Error updating note:', error.message || error);
    return null;
  }
  if (!data || data.length === 0) {
    console.error('No data returned from update');
    return null;
  }
  return data[0];
};

export const deleteNote = async (id) => {
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id);
  if (error) {
    console.error('Error deleting note:', error);
    return false;
  }
  return true;
};
