import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "../features/notes/notesSlice";

const AddNote = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addNote(text));
      setText("");
    }
  };

  return (
    <div className="add-note">
      <textarea
        placeholder="Write your note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
};

export default AddNote;
