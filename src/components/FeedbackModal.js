import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import CloseIcon from "@mui/icons-material/Close";
import FeedbackIcon from "@mui/icons-material/Feedback";

function FeedbackModal({ open, onClose, onSubmit }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    onSubmit(text.trim());
    setText("");
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      container={() => document.querySelector(".app")}
      fullWidth
      maxWidth="sm"
      aria-labelledby="feedback-title"
      PaperProps={{ className: "feedback-modal" }}
    >
      <form onSubmit={handleSubmit}>
        <div className="modal-header">
          <FeedbackIcon />
          <h3 id="feedback-title">Provide Additional Feedback</h3>
          <button
            type="button"
            className="icon-button"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
        <textarea
          rows="5"
          aria-label="Additional feedback"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="ask-button modal-submit">
          Submit
        </button>
      </form>
    </Dialog>
  );
}

export default FeedbackModal;