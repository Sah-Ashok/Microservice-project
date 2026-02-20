import "./MyAccount.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Loader from "../../components/common/Loader";
import Message from "../../components/common/Message";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useAccount } from "../../contexts/AccountContext";

const MyAccount = () => {
  const { isAuth, isLoading: authLoading } = useAuth();
  const { account, loading: accountLoading } = useAccount();
  const navigate = useNavigate();

  if (!authLoading && !isAuth) {
    navigate("/Auth", {
      state: { message: "Please login to access My Account" },
      replace: true,
    });
    return null;
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
  };

  return (
    <>
      <Header />

      {authLoading || accountLoading ? (
        <Loader />
      ) : !account ? (
        <Message type="error" text="Account not found" />
      ) : (
        <tr>
          <td align="center">
            <table
              border="2"
              cellPadding="15"
              align="center"
              width="80%"
              className="form-table account-details-table"
            >
              <tbody>
                <tr>
                  <td>
                    <b>Account Number:</b>
                  </td>
                  <td>{account.id}</td>
                </tr>
                <tr>
                  <td>
                    <b>Account Holder Name:</b>
                  </td>
                  <td>{account.name}</td>
                </tr>
                <tr>
                  <td>
                    <b>Email:</b>
                  </td>
                  <td>{account.email}</td>
                </tr>
                <tr>
                  <td>
                    <b>Contact No:</b>
                  </td>
                  <td>{account.phone}</td>
                </tr>
                <tr>
                  <td>
                    <b>Country:</b>
                  </td>
                  <td>{account.country}</td>
                </tr>
                <tr>
                  <td>
                    <b>Profession:</b>
                  </td>
                  <td>{account.profession}</td>
                </tr>
                <tr>
                  <td>
                    <b>Account Balance:</b>
                  </td>
                  <td>
                    <b className="account-balance">₹ {account.balance}</b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Account Status:</b>
                  </td>
                  <td>
                    <span className="status-success">{account.status}</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Opened On:</b>
                  </td>
                  <td>{formatDate(account.created_at)}</td>
                </tr>
              </tbody>
            </table>

            <div className="button-container">
              <button className="btn-primary btn-update">Update Details</button>
              <button className="btn-success">Download Statement</button>
            </div>
          </td>
        </tr>
      )}

      <Footer />
    </>
  );
};

export default MyAccount;
