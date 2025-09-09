// app/data/chatData.ts
export interface Message {
  text: string;
  isUser: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
}

export const initialChatSessions: ChatSession[] = [
  {
    id: "1",
    title: "Hello world",
    messages: [
      { text: "Hi there!", isUser: true },
      { text: "Hello! How can I help you today?", isUser: false },
    ],
  },
  {
    id: "2",
    title: "Next.js questions",
    messages: [
      { text: "How do I use the App Router?", isUser: true },
      { text: "Use the app/ folder for pages.", isUser: false },
    ],
  },
];
