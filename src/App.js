import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Layout from "./components/Layout";
import ChatPage from "./pages/ChatPage";
import HistoryPage from "./pages/HistoryPage";
import { getReplies } from "./utils/getReplies";
import "./App.css";

function createMessage(sender, text) {
  return {
    id: `${Date.now()}-${Math.random()}`,
    sender,
    text,
    time: new Date().toISOString(),
  };
}

function App() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );
  const [conversations, setConversations] = useState(
    () => JSON.parse(localStorage.getItem("conversations")) || []
  );

  // The current chat
  const [conversationId, setConversationId] = useState(() => Date.now());
  const [messages, setMessages] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("conversations", JSON.stringify(conversations));
  }, [conversations]);

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  function handleAsk(text) {
    const result = getReplies(text, selectedProduct);
    setSelectedProduct(result.product);
    if (result.isComplete) setIsComplete(true);
    setIsSaved(false);
    setMessages((current) => [
      ...current,
      createMessage("user", text),
      ...result.replies.map((reply) => createMessage("bot", reply)),
    ]);
  }

  // Thumbs up/down, stars and comments on a single bot reply
  function handleMessageFeedback(id, changes) {
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, ...changes } : message
      )
    );
    setIsSaved(false);

    // Keep the feedback even if the chat itself is never saved
    const stored = JSON.parse(localStorage.getItem("responseFeedback")) || {};
    stored[id] = { ...stored[id], ...changes };
    localStorage.setItem("responseFeedback", JSON.stringify(stored));
  }

  function handleSave() {
    if (messages.length === 0) return;

    const conversation = {
      id: conversationId,
      date: new Date().toISOString(),
      messages,
      rating,
      feedback: feedback.trim(),
    };

    // Remove any older copy of this chat, then add the latest one on top
    setConversations((current) => [
      conversation,
      ...current.filter((item) => item.id !== conversationId),
    ]);
    setIsSaved(true);
  }

  function handleNewChat() {
    handleSave();
    setConversationId(Date.now());
    setMessages([]);
    setSelectedProduct("");
    setIsComplete(false);
    setRating(0);
    setFeedback("");
    setIsSaved(false);
    navigate("/");
  }

  const feedbackProps = {
    rating,
    feedback,
    onRatingChange: (value) => {
      setRating(value);
      setIsSaved(false);
    },
    onFeedbackChange: (value) => {
      setFeedback(value);
      setIsSaved(false);
    },
  };

  return (
    <Routes>
      <Route
        element={
          <Layout
            theme={theme}
            onToggleTheme={toggleTheme}
            onNewChat={handleNewChat}
          />
        }
      >
        <Route
          path="/"
          element={
            <ChatPage
              messages={messages}
              onAsk={handleAsk}
              onSave={handleSave}
              onFeedback={handleMessageFeedback}
              isComplete={isComplete}
              isSaved={isSaved}
              feedbackProps={feedbackProps}
            />
          }
        />
        <Route
          path="/history"
          element={<HistoryPage conversations={conversations} />}
        />
      </Route>
    </Routes>
  );
}

export default App;