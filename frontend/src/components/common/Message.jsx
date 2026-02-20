import "./Message.css";

const Message = ({ type = "info", text }) => {
  if (!text) return null;

  return (
    <tr>
      <td colSpan="2" align="center">
        <div className={`message ${type}`}>
          {text}
        </div>
      </td>
    </tr>
  );
};

export default Message;
