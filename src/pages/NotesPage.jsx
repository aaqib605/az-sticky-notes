import { useState } from "react";

import { fakeData as notes } from "../assets/fakeData.js";
import NoteCard from "../components/NoteCard";

export default function NotesPage() {
  const [activeNoteId, setActiveNoteId] = useState(null);

  return (
    <div>
      {notes.map((note) => (
        <NoteCard
          note={note}
          key={note.$id}
          isActive={note.$id === activeNoteId}
          onActivate={setActiveNoteId}
        />
      ))}
    </div>
  );
}
