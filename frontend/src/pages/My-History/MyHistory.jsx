import "./MyHistory.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PaintData from "./PaintData";

const MyHistory = () => {
  return (
    <>
      <Header />

      <tr>
        <td align="center">
          <table
            border="2"
            cellPadding="12"
            align="center"
            width="95%"
            className="history-table"
          >
            <thead>
              <tr className="table-header">
                <th>Date & Time</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>From / To</th>
                <th>Amount (₹)</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>

            <tbody>
              <PaintData />
            </tbody>
          </table>

          <div className="button-container">
            <button className="btn-primary btn-download">
              Download Statement
            </button>
            <button className="btn-success">
              Filter Transactions
            </button>
          </div>
        </td>
      </tr>

      <Footer />
    </>
  );
};

export default MyHistory;
