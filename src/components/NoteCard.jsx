import { useEffect, useRef, useState } from "react";

import { setNewOffset } from "../utils.js";
import Trash from "../icons/Trash";

export default function NoteCard({ note }) {
  const [position, setPosition] = useState(JSON.parse(note.position));

  const textAreaRef = useRef(null);
  const cardRef = useRef(null);

  const colors = JSON.parse(note.colors);
  const body = JSON.parse(note.body);

  const mouseStartPos = useRef({ x: 0, y: 0 });

  function autoGrow(textAreaRef) {
    const { current } = textAreaRef;

    current.style.height = "auto";
    current.style.height = current.scrollHeight + "px";
  }

  function mouseDown(e) {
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
      }}
      ref={cardRef}
    >
      <div
        className="card-header"
        style={{ backgroundColor: colors.colorHeader }}
        onMouseDown={mouseDown}
      >
        <Trash />
      </div>

      <div className="card-body">
        <textarea
          style={{ color: colors.colorText }}
          defaultValue={body}
          ref={textAreaRef}
          onInput={() => {
            autoGrow(textAreaRef);
          }}
        ></textarea>
      </div>
    </div>
  );
}
