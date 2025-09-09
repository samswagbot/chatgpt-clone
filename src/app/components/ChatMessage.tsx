interface ChatMessageProps {
  message: string;
  isUser?: boolean;
}

export default function ChatMessage({
  message,
  isUser = false,
}: ChatMessageProps) {
  const baseClasses = "p-4 mb-3 max-w-xl break-words rounded-lg shadow-sm";
  const userClasses = "bg-gray-200 text-black ml-auto rounded-br-none";
  const aiClasses = "bg-gray-100 text-black mr-auto rounded-bl-none";

  return (
    <div className={`${baseClasses} ${isUser ? userClasses : aiClasses}`}>
      {message}
    </div>
  );
}
