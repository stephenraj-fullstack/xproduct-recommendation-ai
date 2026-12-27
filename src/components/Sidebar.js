import React from "react";
import { Link } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import newChatIcon from "../assets/newchat.png";
import editIcon from "../assets/edit.png";

function Sidebar({ isOpen, onClose, onNewChat }) {
  function handleNewChat(event) {
    // onNewChat saves the chat, resets it and goes to "/"
    event.preventDefault();
    onNewChat();
    onClose();
  }

  return (
    <aside className={isOpen ? "sidebar open" : "sidebar"}>
      <button type="button" className="close-menu" onClick={onClose}>
        Close <CloseIcon fontSize="small" />
      </button>

      <Link to="/" className="new-chat" onClick={handleNewChat}>
        <img src={newChatIcon} alt="" className="new-chat-logo" />
        <span>Want new suggestion?</span>
        <img src={editIcon} alt="" className="new-chat-edit" />
      </Link>

      <Link to="/history" className="history-link" onClick={onClose}>
        Previous Suggestions
      </Link>
    </aside>
  );
}

export default Sidebar;