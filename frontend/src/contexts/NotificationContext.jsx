import { createContext, useContext, useEffect, useReducer } from "react";
import { notificationReducer } from "./notificationReducer";

const NotificationContext = createContext(null);

const initialState = {
  notifications: [],
  loading: true,
  error: "",
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    notificationReducer,
    initialState
  );

  const fetchNotifications = async () => {
    try {
      const res = await fetch(
        "http://localhost:4004/api/notifications",
        { credentials: "include" }
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      dispatch({
        type: "SET_NOTIFICATIONS",
        payload: data,
      });
    } catch (err) {
      dispatch({
        type: "ERROR",
        payload: err.message,
      });
    }
  };

  const markAsRead = async (id) => {
    await fetch(
      `http://localhost:4004/api/notifications/read/${id}`,
      { method: "POST", credentials: "include" }
    );

    dispatch({ type: "MARK_AS_READ", payload: id });
  };

  const deleteNotification = async (id) => {
    await fetch(
      `http://localhost:4004/api/notifications/${id}`,
      { method: "DELETE", credentials: "include" }
    );

    dispatch({ type: "DELETE_NOTIFICATION", payload: id });
  };

  // 🔹 Initial fetch (once)
  useEffect(() => {
    fetchNotifications();
  }, []);

  // 🔹 POLLING (Option A)
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchNotifications();
    }, 15000); // 15 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications: state.notifications,
        loading: state.loading,
        error: state.error,
        markAsRead,
        deleteNotification,
        dispatch, // for Kafka / WebSocket later
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider"
    );
  }
  return ctx;
};
