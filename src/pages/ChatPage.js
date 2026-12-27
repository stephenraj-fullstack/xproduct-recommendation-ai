import React, { useEffect, useRef, useState } from "react";
import MessageCard from "../components/MessageCard";
import ConversationFeedback from "../components/ConversationFeedback";
import botIcon from "../assets/bot.png";

const suggestions = ["Jeans", "Smartphone", "Laptop", "T-Shirt"];

function ChatPage({
  messages,
  onAsk,
  onSave,
  onFeedback,
  isComplete,
  isSaved,
  feedbackProps,
}) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Scroll to the newest message
  useEffect(() => {
    if (messages.length > 0) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length]);

  function handleAsk(event) {
    event.preventDefault();
    if (!input.trim()) return;
    onAsk(input.trim());
    setInput("");
  }

  return (
    <div className="chat-page">
      <div className="chat-area">
        {messages.length === 0 ? (
          <div className="welcome">
            <h2>Hi, Please tell me what you want?</h2>
            <img src={botIcon} alt="" className="welcome-bot" />
            <div className="suggestions">
              {suggestions.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="suggestion-card"
                  onClick={() => onAsk(name)}
                >
                  <strong>{name}</strong>
                  <span>Get immediate AI generated response</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageCard
              key={message.id}
              message={message}
              onFeedback={onFeedback}
            />
          ))
        )}

        {isComplete && <ConversationFeedback {...feedbackProps} />}
        {isSaved && <p className="saved-note">Conversation saved!</p>}
        <div ref={bottomRef} />
      </div>

      <div className="input-row">
        <form className="ask-form" onSubmit={handleAsk}>
          <input
            type="text"
            placeholder="Please tell me about your query!"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button type="submit" className="ask-button">
            Ask
          </button>
        </form>
        <div>
          <button
            type="button"
            className="save-button"
            disabled={messages.length === 0}
            onClick={onSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;