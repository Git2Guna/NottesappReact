import { useDispatch } from "react-redux";
import { deleteNote, editNote } from "../features/notes/notesSlice";
import { useState } from "react";

const NoteCard = ({ note }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(note.text);

  const saveEdit = () => {
    dispatch(editNote({ id: note.id, text }));
    setEdit(false);
  };

  return (
    <div className="note-card">
      {edit ? (
        <>
          <textarea value={text} onChange={(e) => setText(e.target.value)} />
          <button className="save-btn" onClick={saveEdit}>Save</button>
        </>
      ) : (
        <>
          <p>{note.text}</p>
          <span className="date">{note.date}</span>
          <div className="actions">
            <button onClick={() => setEdit(true)}>Edit</button>
            <button onClick={() => dispatch(deleteNote(note.id))}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;
