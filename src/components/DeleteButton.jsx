import { useContext } from "react";

import { deleteNote } from "../appwrite/databases";
import Trash from "../icons/Trash";
import { NoteContext } from "../context/note-context";

export default function DeleteButton({ noteId }) {
  const { setNotes } = useContext(NoteContext);

  async function handleDelete() {
    deleteNote(noteId);

    setNotes((prevState) => prevState.filter((note) => note.$id !== noteId));
  }

  return (
    <div onClick={handleDelete}>
      <Trash />
    </div>
  );
}
