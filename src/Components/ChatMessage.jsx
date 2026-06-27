import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import LoadingSpinner from "../assets/loading-spinner.gif";
import "./ChatMessage.css";

function ChatMessage({ message, sender, time }) {
  return (
    <div className={sender + "Msg chatMessage"}>
      {sender === "robot" && <img src={RobotProfileImage} alt="Robot Icon" />}

      <div className="chatMessageText">
        {message === undefined ? (
          <img className="loading-image" src={LoadingSpinner} alt="Spinner" />
        ) : (
          message
        )}
        <span className="timeSent">{time}</span>
      </div>

      {sender === "user" && <img src={UserProfileImage} alt="User Icon" />}
    </div>
  );
}
export default ChatMessage;
