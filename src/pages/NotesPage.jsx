import { useEffect, useState } from "react";

import { listNotes } from "../appwrite/databases.js";
import NoteCard from "../components/NoteCard";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);

  useEffect(() => {
    listNotes().then(setNotes).catch(console.error);
  }, []);

  return (
    <div>
      {notes.map((note) => (
        <NoteCard
          note={note}
          key={note.$id}
          isActive={note.$id === activeNoteId}
          onActivate={setActiveNoteId}
          setNotes={setNotes}
        />
      ))}
    </div>
  );
}
