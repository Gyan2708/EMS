import { useState } from "react";
import axios from "axios";
import {
  MessageCircle,
  SendHorizonal,
  X,
  Bot,
} from "lucide-react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋 Welcome to EMS AI Assistant.",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/chatbot",
        {
          message: currentMessage,
        }
      );

      const botMessage = {
        sender: "bot",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Server error. Please check backend.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 rounded-2xl shadow-2xl hover:scale-105 transition duration-300"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-[370px] h-[550px] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl overflow-hidden flex flex-col z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 flex items-center gap-3">
            <div className="bg-white text-indigo-700 p-2 rounded-2xl">
              <Bot size={24} />
            </div>

            <div>
              <h2 className="font-bold text-lg">
                EMS AI Assistant
              </h2>

              <p className="text-xs text-gray-200">
                Powered by Gemini AI
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="bg-white w-fit px-4 py-2 rounded-2xl text-sm shadow">
                AI is typing...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-white flex items-center gap-3">
            <input
              type="text"
              placeholder="Ask anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              className="flex-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              onClick={sendMessage}
              className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-2xl transition"
            >
              <SendHorizonal size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;