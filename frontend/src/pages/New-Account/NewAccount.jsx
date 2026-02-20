import { useState } from "react";
import "./NewAccount.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Loader from "../../components/common/Loader";
import Message from "../../components/common/Message";
import { useEffect } from "react";
import useApi from "../../hooks/useApi";

const NewAccount = () => {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    email: "",
    profession: "",
    phone: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const { request, loading} = useApi();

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

  const result = await request("http://localhost:4001/api/accounts", {
    method: "POST",
    body: JSON.stringify(formData),
  });

  if (!result.success) {
    setMessage({
      type: "error",
      text: result.error,
    });
    return;
  }
  setMessage({
    type: "success",
    text: "Account created successfully! Status: PENDING",
  });

  setFormData({
    name: "",
    country: "",
    email: "",
    profession: "",
    phone: "",
  });
};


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
              cellPadding="15"
              align="center"
              width="80%"
              className="form-table"
            >
              <tbody>
                <tr>
                  <td>
                    <b>Account Holder Name :</b>
                  </td>
                  <td>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Country :</b>
                  </td>
                  <td>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Email :</b>
                  </td>
                  <td>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Profession :</b>
                  </td>
                  <td>
                    <input
                      type="text"
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    <b>Contact No :</b>
                  </td>
                  <td>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field"
                    />
                  </td>
                </tr>

                <tr>
                  <td colSpan="2" align="center">
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={loading}
                    >
                      {loading ? "Processing..." : "Open Account"}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </form>
        </td>
      </tr>

      <Footer />
    </>
  );
};

export default NewAccount;
