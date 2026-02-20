import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
import { useAccount } from "../../contexts/AccountContext";
import { useNotifications } from "../../contexts/NotificationContext";
import useApi from "../../hooks/useApi";
import "./Header.css";

const Header = () => {
  const { isAuth, isLoading, setUser } = useAuth();
  const { account, setAccount } = useAccount();
  const { notifications } = useNotifications();
  const { request } = useApi();

  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount =
    notifications?.filter((n) => !n.read).length || 0;

  const handleLogout = async () => {
    const result = await request("http://localhost:4002/api/logout", {
      method: "POST",
    });

    setUser(null);
    setAccount(null);

    navigate("/Auth", {
      replace: true,
      state: {
        message: result?.data?.message || "Logged out successfully",
      },
    });
  };

  if (isLoading) return null;

  const pageTitles = {
    "/": "Welcome To ZENO Bank",
    "/New-Account": "Open New Account",
    "/Transaction": "Money Transfer",
    "/My-Account": "My Account Details",
    "/My-History": "Look At Your History",
    "/View-All": "All Users Accounts",
    "/Notification": "Your Notifications",
  };

  const heading = pageTitles[location.pathname] || "ZENO Bank";

  return (
    <>
      <tr>
        <td align="center">
          <h1>ZENO Bank - Next Step to Dream</h1>
        </td>
      </tr>

      <tr>
        <td>
          <table width="100%">
            <tbody>
              <tr>
                <td>
                  {isAuth && account
                    ? `Hey, ${account.name} 😊 Welcome back`
                    : "Welcome, Guest"}
                </td>

                <td align="right">
                  {isAuth ? (
                    <>
                      <button onClick={handleLogout}>Logout</button>

                      <NavLink
                        to="/Notification"
                        className="notification-bell"
                      >
                        <FaBell />
                        {unreadCount > 0 && (
                          <span className="notification-badge">
                            {unreadCount}
                          </span>
                        )}
                      </NavLink>
                    </>
                  ) : (
                    <NavLink to="/Auth">Login</NavLink>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>

      <tr>
        <td align="center">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>

          {!isAuth && (
            <NavLink to="/New-Account" className="nav-link">
              New_Account
            </NavLink>
          )}

          {isAuth && (
            <>
              <NavLink to="/Transaction" className="nav-link">
                Money_Transfer
              </NavLink>

              <NavLink to="/My-Account" className="nav-link">
                My_Account
              </NavLink>

              <NavLink to="/My-History" className="nav-link">
                Transaction_History
              </NavLink>

              <NavLink to="/View-All" className="nav-link">
                View All
              </NavLink>
            </>
          )}
        </td>
      </tr>

      <tr>
        <td align="center">
          <h2 className="page-heading">{heading}</h2>
        </td>
      </tr>
    </>
  );
};

export default Header;
