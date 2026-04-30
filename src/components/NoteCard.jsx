import { useEffect, useRef, useState } from "react";

import { autoGrow, setNewOffset } from "../utils.js";
import { updateNote } from "../appwrite/databases.js";
import Spinner from "../icons/Spinner.jsx";
import DeleteButton from "./DeleteButton.jsx";

export default function NoteCard({ note, isActive, onActivate, setNotes }) {
  const [position, setPosition] = useState(JSON.parse(note.position));
  const [saving, setSaving] = useState(false);

  const textAreaRef = useRef(null);
  const cardRef = useRef(null);
  const keyUpTimer = useRef(null);

  const colors = JSON.parse(note.colors);
  const body = note.body;

  const mouseStartPos = useRef({ x: 0, y: 0 });

  async function saveData(key, value) {
    const payload = { [key]: JSON.stringify(value) };

    try {
      await updateNote(note.$id, payload);
    } catch (error) {
      console.error(error);
    }

    setSaving(false);
  }

  function mouseDown(e) {
    onActivate(note.$id);

    mouseStartPos.current.x = e.clientX;

    mouseStartPos.current.y = e.clientY;

    document.addEventListener("mousemove", mouseMove);

    document.addEventListener("mouseup", mouseUp);
  }

  function mouseMove(e) {
    let mouseMoveDir = {
      x: mouseStartPos.current.x - e.clientX,

      y: mouseStartPos.current.y - e.clientY,
    };

    mouseStartPos.current.x = e.clientX;

    mouseStartPos.current.y = e.clientY;

    const newPosition = setNewOffset(cardRef.current, mouseMoveDir);

    setPosition(newPosition);
  }

  function mouseUp() {
    document.removeEventListener("mousemove", mouseMove);
    document.removeEventListener("mouseup", mouseUp);

    const newPosition = setNewOffset(cardRef.current);

    saveData("position", newPosition);
  }

  async function handleKeyUp() {
    setSaving(true);

    if (keyUpTimer.current) {
      clearTimeout(keyUpTimer.current);
    }

    keyUpTimer.current = setTimeout(() => {
      saveData("body", textAreaRef.current.value);
    }, 2000);
  }

  useEffect(() => {
    autoGrow(textAreaRef);
  }, []);

  return (
    <div
      className="card"
      style={{
        backgroundColor: colors.colorBody,
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: isActive ? 2 : 1,
      }}
      ref={cardRef}
    >
      <div
        className="card-header"
        style={{ backgroundColor: colors.colorHeader }}
        onMouseDown={mouseDown}
      >
        <DeleteButton noteId={note.$id} setNotes={setNotes} />

        {saving && (
          <div className="card-saving">
            <Spinner color={colors.colorText} />
            <span style={{ color: colors.colorText }}>Saving...</span>
          </div>
        )}
      </div>

      <div className="card-body">
        <textarea
          style={{ color: colors.colorText }}
          defaultValue={body}
          ref={textAreaRef}
          onInput={() => {
            autoGrow(textAreaRef);
          }}
          onFocus={() => {
            onActivate(note.$id);
          }}
          onKeyUp={handleKeyUp}
        ></textarea>
      </div>
    </div>
  );
}
