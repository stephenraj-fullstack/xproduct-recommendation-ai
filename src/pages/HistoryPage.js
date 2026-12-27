import React, { useState } from "react";
import Rating from "@mui/material/Rating";
import { format, isToday } from "date-fns";
import MessageCard from "../components/MessageCard";

function getDateLabel(date) {
  const day = new Date(date);
  return isToday(day) ? "Today's chats" : format(day, "dd MMM yyyy");
}

function HistoryPage({ conversations }) {
  const [ratingFilter, setRatingFilter] = useState("all");

  const filtered = conversations.filter(
    (item) => ratingFilter === "all" || item.rating === Number(ratingFilter)
  );

  return (
    <div className="history-page">
      <h2>Previous Suggestions</h2>

      <label className="filter">
        <span>Filter by rating</span>
        <select
          value={ratingFilter}
          onChange={(event) => setRatingFilter(event.target.value)}
        >
          <option value="all">All Ratings</option>
          {[1, 2, 3, 4, 5].map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>
      </label>

      {filtered.length === 0 && <p>No conversations found.</p>}

      {filtered.map((item, index) => {
        const label = getDateLabel(item.date);
        const isNewDay =
          index === 0 || label !== getDateLabel(filtered[index - 1].date);

        return (
          <React.Fragment key={item.id}>
            {isNewDay && <h3>{label}</h3>}
            <article className="saved-conversation">
              {item.messages.map((message) => (
                <MessageCard key={message.id} message={message} />
              ))}
              <div className="saved-feedback">
                <strong>Rating:</strong>
                {item.rating > 0 ? (
                  <Rating value={item.rating} readOnly size="small" />
                ) : (
                  <span>Not rated</span>
                )}
                {item.feedback && <p>Feedback: {item.feedback}</p>}
              </div>
            </article>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default HistoryPage;