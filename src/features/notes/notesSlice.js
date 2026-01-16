import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = { notes: [] };

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: {
      reducer(state, action) {
        state.notes.unshift(action.payload);
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text,
            date: new Date().toLocaleString(),
          },
        };
      },
    },
    deleteNote(state, action) {
      state.notes = state.notes.filter(n => n.id !== action.payload);
    },
    editNote(state, action) {
      const { id, text } = action.payload;
      const note = state.notes.find(n => n.id === id);
      if (note) note.text = text;
    },
  },
});

export const { addNote, deleteNote, editNote } = notesSlice.actions;
export default notesSlice.reducer;
