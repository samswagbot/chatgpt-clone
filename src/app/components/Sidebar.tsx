import { ChatSession } from "../data/chatsData";

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
}

export default function Sidebar({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
}: SidebarProps) {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col p-4">
      <button
        onClick={onNewChat}
        className="bg-gray-700 hover:bg-gray-600 transition-colors rounded px-4 py-2 mb-4 font-semibold flex items-center justify-center"
      >
        + New Chat
      </button>

      <div className="flex-1 overflow-y-auto space-y-2">
        {sessions.map((s) => {
          const isActive = s.id === currentSessionId;
          const buttonClasses = `w-full text-left px-3 py-2 rounded hover:bg-gray-700 transition-colors${
            isActive ? " bg-gray-700 font-semibold" : ""
          }`;

          return (
            <button
              key={s.id}
              onClick={() => onSelectSession(s.id)}
              className={buttonClasses}
            >
              {s.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
