import useAutoScroll from "../customHooks/useAutoScroll";
import ChatMessage from "./ChatMessage";

function ChatMessages({ chatMessages }) {
  const chatMsgRef = useAutoScroll(chatMessages);

  return (
    <div className="chatMessages" ref={chatMsgRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            key={chatMessage.id}
            message={chatMessage.message}
            sender={chatMessage.sender}
            time={chatMessage.time}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;
