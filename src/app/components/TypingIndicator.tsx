
export default function TypingIndicator() {
  return (
    <div className="p-4 mb-3 max-w-xl bg-gray-100 text-black rounded-bl-none rounded-lg flex space-x-1">
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
    </div>
  );
}
