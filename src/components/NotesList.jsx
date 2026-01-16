import { useSelector } from "react-redux";
import NoteCard from "./NoteCard";

const NotesList = () => {
  const notes = useSelector((state) => state.notes.notes);

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
};

export default NotesList;
