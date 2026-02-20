import { useState } from "react";
import "./Transaction.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import useApi from "../../hooks/useApi";
import Message from "../../components/common/Message";
import Loader from "../../components/common/Loader";

const Transaction = () => {
  const { request, loading } = useApi();

  const [formData, setFormData] = useState({
    receiverEmail: "",
    amount: "",
    remarks: "",
  });

  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    const result = await request(
      "http://localhost:4003/api/transactions/transfer",
      {
        method: "POST",
        body: JSON.stringify(formData),
      }
    );

    if (!result || !result.success) {
      setMessage({
        type: "error",
        text: result?.error || "Transaction failed",
      });
      return;
    }

    setMessage({
      type: "success",
      text: "Money transferred successfully",
    });

    setFormData({
      receiverEmail: "",
      amount: "",
      remarks: "",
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
              width="70%"
              className="form-table"
            >
              <tbody>
                <tr>
                  <td colSpan="2" align="center">
                    <p>Transfer money securely to another account</p>
                  </td>
                </tr>

                <tr>
                  <td><b>Receiver Email :</b></td>
                  <td>
                    <input
                      type="email"
                      name="receiverEmail"
                      value={formData.receiverEmail}
                      onChange={handleChange}
                      required
                      className="input-field-large"
                    />
                  </td>
                </tr>

                <tr>
                  <td><b>Amount (₹) :</b></td>
                  <td>
                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      min="1"
                      className="input-field-large"
                    />
                  </td>
                </tr>

                <tr>
                  <td><b>Remarks :</b></td>
                  <td>
                    <textarea
                      name="remarks"
                      value={formData.remarks}
                      onChange={handleChange}
                      rows="3"
                      className="input-field-large"
                    />
                  </td>
                </tr>

                <tr>
                  <td colSpan="2" align="center">
                    <button type="submit">Transfer Money</button>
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

export default Transaction;
