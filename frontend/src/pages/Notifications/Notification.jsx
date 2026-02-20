import "./Notification.css";
import {
  FiBell,
  FiCheckCircle,
  FiAlertCircle,
  FiTrash2,
  FiCheck,
} from "react-icons/fi";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Loader from "../../components/common/Loader";
import { useNotifications } from "../../contexts/NotificationContext";

// Map backend notification type → icon
const iconMap = {
  credit: <FiBell />,
  alert: <FiAlertCircle />,
  success: <FiCheckCircle />,
};

const Notification = () => {
  const {
    notifications,
    loading,
    error,
  } = useNotifications();

  const formatTime = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <>
      <Header />

      {loading && (
        <tr>
          <td colSpan="4" style={{ textAlign: "center", padding: "40px" }}>
            <Loader />
          </td>
        </tr>
      )}

      {error && (
        <tr>
          <td
            colSpan="4"
            style={{
              textAlign: "center",
              color: "red",
              padding: "20px",
              whiteSpace: "pre-wrap",
              fontFamily: "monospace",
            }}
          >
            <strong>Error:</strong> {error}
          </td>
        </tr>
      )}

      {!loading && !error && (
        <tr>
          <td align="center">
            <table
              border="2"
              cellPadding="10"
              width="95%"
              className="notification-table"
            >
              <thead>
                <tr className="table-header">
                  <th>Icon</th>
                  <th>Message</th>
                  <th>Timestamp</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {notifications.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No notifications found
                    </td>
                  </tr>
                )}

                {notifications.map((notification) => (
                  <tr
                    key={notification.id}
                    className={`notification-row ${
                      notification.read ? "read" : "unread"
                    }`}
                  >
                    <td className="icon-cell">
                      <span
                        className={`notification-icon ${notification.type}`}
                      >
                        {iconMap[notification.type] || <FiBell />}
                      </span>
                    </td>

                    <td className="message-cell">
                      {notification.message}
                    </td>

                    <td className="timestamp-cell">
                      {formatTime(notification.timestamp)}
                    </td>

                    <td className="actions-cell">
                      {!notification.read && (
                        <button
                          className="action-btn mark-read"
                          title="Mark as Read"
                        >
                          <FiCheck /> Read
                        </button>
                      )}

                      <button
                        className="action-btn delete"
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </td>
        </tr>
      )}

      <Footer />
    </>
  );
};

export default Notification;
