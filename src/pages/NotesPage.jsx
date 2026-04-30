import { useContext, useState } from "react";

import NoteCard from "../components/NoteCard";
import { NoteContext } from "../context/note-context.js";
import Controls from "../components/Controls.jsx";

export default function NotesPage() {
  const { notes } = useContext(NoteContext);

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

      <Controls />
    </div>
  );
}
