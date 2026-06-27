import { useState } from "react";
import ChatInput from "./Components/ChatInput";
import ChatMessages from "./Components/ChatMessages";
import Welcome from "./Components/Welcome";
import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className="chatArea">
      {chatMessages.length === 0 && <Welcome />}
      {chatMessages.length !== 0 && (
        <ChatMessages
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      )}
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
