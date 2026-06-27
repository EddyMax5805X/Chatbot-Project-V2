import { useState } from "react";
import { Chatbot } from "../chatbot";
import "./ChatInput.css";

export default function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText({ target }) {
    setInputText(target.value);
  }

  async function sendMsg() {
    if (isLoading) return;
    if (!inputText) return alert("Não pode enviar uma mensagem vazia.");

    const newChatMessages = [
      ...chatMessages,
      {
        id: crypto.randomUUID(),
        message: inputText,
        sender: "user",
      },
    ];

    setIsLoading(true);
    setInputText("");

    setChatMessages(newChatMessages);

    // Loading Message
    setChatMessages([
      ...newChatMessages,
      {
        id: crypto.randomUUID(),

        sender: "robot",
      },
    ]);

    const response = await Chatbot.getResponseAsync(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        id: crypto.randomUUID(),
        message: response,
        sender: "robot",
      },
    ]);
    setIsLoading(false);
  }

  function handleKeyDown(key) {
    if (key === "Enter") {
      sendMsg();
    } else if (key === "Escape") {
      setInputText("");
    }
  }

  return (
    <div className="chatInputs">
      <input
        className="chatMessageInput"
        type="text"
        placeholder="Send a message to the robot..."
        size={50}
        value={inputText}
        onChange={saveInputText}
        onKeyDown={({ key }) => handleKeyDown(key)}
      />
      <input
        className="sendButton"
        type="button"
        value="Send"
        onClick={sendMsg}
        disabled={isLoading}
      />
    </div>
  );
}
