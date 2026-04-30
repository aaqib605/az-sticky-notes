import { deleteNote } from "../appwrite/databases";
import Trash from "../icons/Trash";

export default function DeleteButton({ noteId, setNotes }) {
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
