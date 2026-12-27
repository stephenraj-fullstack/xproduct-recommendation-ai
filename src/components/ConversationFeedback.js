import React from "react";
import Rating from "@mui/material/Rating";

function ConversationFeedback({
  rating,
  feedback,
  onRatingChange,
  onFeedbackChange,
}) {
  return (
    <section className="conversation-feedback">
      <strong>How was this conversation?</strong>
      <Rating
        name="overall-rating"
        value={rating}
        onChange={(event, value) => onRatingChange(value || 0)}
      />
      <textarea
        rows="2"
        aria-label="Conversation feedback"
        placeholder="Tell us more (optional)"
        value={feedback}
        onChange={(event) => onFeedbackChange(event.target.value)}
      />
      <span className="time">Click Save to keep your rating and feedback.</span>
    </section>
  );
}

export default ConversationFeedback;