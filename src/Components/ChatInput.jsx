import { useEffect, useState } from "react";
import { Chatbot } from "../chatbot";
import "./ChatInput.css";
import dayjs from "dayjs";

export default function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setInterval(() => {
      setTime(dayjs().format("h:mm A"));
    }, 1000);
  }, [chatMessages]);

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
        time: time,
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
        time: time,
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
        id="sendButton"
        className="inputButton"
        type="button"
        value="Send"
        onClick={sendMsg}
        disabled={isLoading}
      />
      <input
        id="clearLocalStorage"
        className="inputButton"
        type="button"
        value="Clear LS"
        onClick={() => setChatMessages([])}
      />
    </div>
  );
}
