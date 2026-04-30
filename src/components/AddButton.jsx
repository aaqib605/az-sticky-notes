import { useRef, useContext } from "react";

import Plus from "../icons/Plus";
import colors from "../assets/colors.json";
import { createNote } from "../appwrite/databases";
import { NoteContext } from "../context/note-context";

export default function AddButton() {
  const { setNotes } = useContext(NoteContext);

  const startingPos = useRef(10);

  async function addNote() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const payload = {
      body: "",
      position: JSON.stringify({
        x: startingPos.current,
        y: startingPos.current,
      }),
      colors: JSON.stringify(randomColor),
    };

    try {
      const response = await createNote(payload);

      startingPos.current += 10;
      setNotes((prevState) => [response, ...prevState]);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div id="add-btn" onClick={addNote}>
      <Plus />
    </div>
  );
}
