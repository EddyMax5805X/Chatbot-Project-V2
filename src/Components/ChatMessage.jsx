import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import LoadingSpinner from "../assets/loading-spinner.gif";

function ChatMessage({ message, sender }) {
  console.log(UserProfileImage);
  return (
    <div className={sender + "Msg chatMessage"}>
      {sender === "robot" && <img src={RobotProfileImage} alt="Robot Icon" />}

      <div className="chatMessageText">
        {message === undefined ? (
          <img className="loading-image" src={LoadingSpinner} alt="Spinner" />
        ) : (
          message
        )}
      </div>

      {sender === "user" && <img src={UserProfileImage} alt="User Icon" />}
    </div>
  );
}
export default ChatMessage;
