import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./routes/App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import NewAccount from "./pages/New-Account/NewAccount.jsx";
import Login from "./pages/Login/Login.jsx";
import Transaction from "./pages/Transaction/Transaction.jsx";
import MyAccount from "./pages/My-Account/MyAccount.jsx";
import MyHistory from "./pages/My-History/MyHistory.jsx";
import ViewAll from "./pages/View-All/ViewAll.jsx";
import Notifications from "./pages/Notifications/Notification.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { AccountProvider } from "./contexts/AccountContext.jsx";
import { NotificationProvider } from "./contexts/NotificationContext.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/Notification",
        element: <Notifications/>
      },
      {
        path: "/New-Account",
        element: (
         
            <NewAccount />
          
        ),
      },
      {
        path: "/Auth",
        element: <Login />,
      },
      {
        path: "/Transaction",
        element: (
          <ProtectedRoute>
            <Transaction />
          </ProtectedRoute>
        ),
      },
      {
        path: "/My-Account",
        element: (
          <ProtectedRoute>
            <MyAccount />
          </ProtectedRoute>
        ),
      },
      {
        path: "/My-History",
        element: (
          <ProtectedRoute>
            <MyHistory />
          </ProtectedRoute>
        ),
      },
      {
        path: "/View-All",
        element: (
          <ProtectedRoute>
            <ViewAll />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <AccountProvider>
        <NotificationProvider>
        <RouterProvider router={router} />
        </NotificationProvider>
      </AccountProvider>
    </AuthProvider>
  </StrictMode>,
);
