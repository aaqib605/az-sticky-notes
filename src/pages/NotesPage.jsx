import { fakeData as notes } from "../assets/fakeData.js";
import NoteCard from "../components/NoteCard";

export default function NotesPage() {
  return (
    <div>
      {notes.map((note) => (
        <NoteCard note={note} key={note.$id} />
      ))}
    </div>
  );
}
