import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Loader from "../../components/common/Loader";
import Message from "../../components/common/Message";
import useApi from "../../hooks/useApi";
import { useAuth } from "../../contexts/AuthContext.jsx";

import { useLocation } from "react-router-dom";
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const location = useLocation();
  const [message, setMessage] = useState({ type: "", text: "" });

  const { request, loading } = useApi();
  const { isAuth, isLoading , setUser} = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.message) {
      setMessage({ type: "error", text: location.state.message });
    }
  }, [location.state]);

  useEffect(() => {
    if (!isLoading && isAuth) {
      navigate("/", { replace: true });
    }
  }, [isAuth, isLoading, navigate]);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ type: "", text: "" });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const result = await request("http://localhost:4002/api/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });

    if (!result || !result.success) {
      setMessage({
        type: "error",
        text: result?.error || "Login failed",
      });
      return;
    }

    setUser(result.data.user);
    
    setMessage({
      type: "success",
      text: "Login successful. Redirecting to home...",
    });

    setTimeout(() => {
      navigate("/", { replace: true });
    }, 3000);
  };

  
  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Header />

      {loading && <Loader />}
      <Message type={message.type} text={message.text} />

      <tr>
        <td align="center">
          <form onSubmit={handleSubmit}>
            <table
              border="2"
              cellPadding="20"
              align="center"
              width="50%"
              className="form-table"
            >
              <tbody>
                <tr>
                  <td colSpan="2" align="center" className="welcome-header">
                    <h3 className="welcome-title">Welcome Back!</h3>
                  </td>
                </tr>

                <tr>
                  <td width="30%" className="form-label-cell">
                    <b>Email :</b>
                  </td>
                  <td className="form-input-cell">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field-large"
                    />
                  </td>
                </tr>

                <tr>
                  <td className="form-label-cell">
                    <b>Password :</b>
                  </td>
                  <td className="form-input-cell">
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="input-field-large"
                    />
                  </td>
                </tr>

                <tr>
                  <td colSpan="2" align="center" className="button-cell">
                    <button
                      type="submit"
                      className="login-button"
                      disabled={loading}
                    >
                      {loading ? "Logging in..." : "Login"}
                    </button>
                  </td>
                </tr>

                <tr>
                  <td
                    colSpan="2"
                    align="center"
                    className="forgot-password-cell"
                  >
                    <a href="#" className="forgot-password-link">
                      Forgot Password?
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </form>

          <br />
          <p>
            Don't have an account?
            <a href="/New-Account" className="signup-link">
              Open New Account
            </a>
          </p>
        </td>
      </tr>

      <Footer />
    </>
  );
};

export default Login;
