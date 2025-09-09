"use client";
import Sidebar from "./components/Sidebar";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import TypingIndicator from "./components/TypingIndicator";
import { useState, useEffect, useRef } from "react";
import { initialChatSessions, ChatSession, Message } from "./data/chatsData";

export default function Page() {
  const [sessions, setSessions] = useState<ChatSession[]>(initialChatSessions);
  const [currentSession, setCurrentSession] = useState<ChatSession>(
    initialChatSessions[0]
  );
  const [messages, setMessages] = useState<Message[]>(
    initialChatSessions[0].messages
  );
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll when messages update
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const newMessages = [...messages, { text, isUser: true }];
    setMessages(newMessages);

    // Update title for new chat if it's still "New Chat"
    if (currentSession.title === "New Chat" && text.trim().length > 0) {
      const updatedSession = { ...currentSession, title: text.slice(0, 20) };
      setCurrentSession(updatedSession);
      setSessions((prev) =>
        prev.map((s) => (s.id === currentSession.id ? updatedSession : s))
      );
    }

    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { text: data.message, isUser: false }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Error fetching AI response.", isUser: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const switchSession = (id: string) => {
    const session = sessions.find((s) => s.id === id);
    if (!session) return;
    setCurrentSession(session);
    setMessages(session.messages);
  };

  const createNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
    };
    setSessions([newSession, ...sessions]);
    setCurrentSession(newSession);
    setMessages([]);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSession.id}
        onSelectSession={switchSession}
        onNewChat={createNewChat}
      />
      <div className="flex-1 flex flex-col p-4">
        <div className="flex-1 overflow-y-auto mb-2 space-y-2">
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg.text} isUser={msg.isUser} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
        <ChatInput onSend={sendMessage} />
      </div>
    </div>
  );
}
