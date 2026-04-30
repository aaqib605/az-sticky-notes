import { useState, useEffect } from "react";

import Spinner from "../icons/Spinner";
import { listNotes } from "../appwrite/databases";
import { NoteContext } from "./note-context";

export function NotesProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function init() {
      try {
        const notes = await listNotes();
        setNotes(notes);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    init();
  }, []);

  const contextData = { notes, setNotes };

  return (
    <NoteContext.Provider value={contextData}>
      {loading ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
          }}
        >
          <Spinner size="100" />
        </div>
      ) : (
        children
      )}
    </NoteContext.Provider>
  );
}
