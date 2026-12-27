import React, { useState } from "react";
import { format } from "date-fns";
import Rating from "@mui/material/Rating";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import FeedbackModal from "./FeedbackModal";
import botIcon from "../assets/bot.png";
import personIcon from "../assets/person.png";

// Turns web addresses inside the text into clickable links
function renderText(text) {
  return text.split(/(https?:\/\/\S+)/).map((part, index) =>
    part.startsWith("http") ? (
      <a key={index} href={part} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : (
      part
    )
  );
}

function MessageCard({ message, onFeedback }) {
  const [isHovered, setIsHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const isBot = message.sender === "bot";
  const canReview = isBot && Boolean(onFeedback);
  const showThumbs = isHovered || Boolean(message.reaction);

  function handleThumbsUp() {
    onFeedback(message.id, { reaction: "up", feedback: "" });
  }

  function handleFeedbackSubmit(feedback) {
    onFeedback(message.id, { reaction: "down", rating: 0, feedback });
    setModalOpen(false);
  }

  return (
    <div
      className={isBot ? "message bot" : "message user"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={isBot ? botIcon : personIcon} alt="" className="avatar" />
      <div className="message-body">
        <strong>{isBot ? "Product Recommendation AI" : "You"}</strong>
        <p>{renderText(message.text)}</p>

        <div className="message-footer">
          <span className="time">
            {format(new Date(message.time), "hh:mm a")}
          </span>
          {canReview && (
            <span className={showThumbs ? "thumbs visible" : "thumbs"}>
              <button
                type="button"
                aria-label="Thumbs up"
                className={
                  message.reaction === "up" ? "icon-button active" : "icon-button"
                }
                onClick={handleThumbsUp}
              >
                <ThumbUpIcon fontSize="small" />
              </button>
              <button
                type="button"
                aria-label="Thumbs down"
                className={
                  message.reaction === "down"
                    ? "icon-button active"
                    : "icon-button"
                }
                onClick={() => setModalOpen(true)}
              >
                <ThumbDownIcon fontSize="small" />
              </button>
            </span>
          )}
        </div>

        {canReview && message.reaction === "up" && (
          <div className="response-rating">
            <span className="time">Rate this response:</span>
            <Rating
              name={`rating-${message.id}`}
              value={message.rating || 0}
              onChange={(event, value) =>
                onFeedback(message.id, { rating: value || 0 })
              }
            />
          </div>
        )}

        {!canReview && message.rating > 0 && (
          <Rating value={message.rating} readOnly size="small" />
        )}
        {message.feedback && (
          <p className="response-feedback">Feedback: {message.feedback}</p>
        )}
      </div>

      {canReview && (
        <FeedbackModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleFeedbackSubmit}
        />
      )}
    </div>
  );
}

export default MessageCard;