
interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface({
  onSend,
  messages=[],
  setMessages,
  input,
  setInput
}: {
  onSend: (msg: string) => void;
  messages:any[];
  setMessages:(msg:any)=>void;
  input:string;
  setInput:(ip:string)=>void;
}) {
  

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    await onSend(input);
  };

  return (
    <div className="p-6 bg-gradient-to-r from-gray-700 to-gray-200 shadow-xl rounded-2xl border border-white/20 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-4">Ask About Candidate</h2>

      <div className="h-72 overflow-y-auto space-y-3 pr-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl max-w-[80%] ${
              m.role === "user"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white ml-auto"
                : "bg-white/20 backdrop-blur-sm text-white font-semibold text-2xl"
            }`}
          >
            {m.content}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-white text-black placeholder-white/50 focus:outline-none"
          placeholder="Ask something..."
        />
        <button
          onClick={handleSend}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
