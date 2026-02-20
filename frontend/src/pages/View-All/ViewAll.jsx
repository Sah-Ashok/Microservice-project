import "./ViewAll.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PaintUserData from "./PaintUserData";

const ViewAll = () => {
  return (
<>
       <Header></Header>
          <tr>
            <td align="center">
              <table
                border="2"
                cellPadding="12"
                align="center"
                width="98%"
                className="accounts-table"
              >
                <thead>
                  <tr className="table-header">
                    <th>Account No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Country</th>
                    <th>Profession</th>
                    <th>Balance (₹)</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <PaintUserData></PaintUserData>
              </table>
              <p className="account-summary">
                <b>Total Accounts: 8</b> | Active: 6 | Pending: 1 | Inactive: 1
              </p>
              <div className="button-group">
                <button className="btn-success btn-export">
                  Export to Excel
                </button>
                <button className="btn-primary">Print Report</button>
              </div>
            </td>
          </tr>
      <Footer></Footer>
  </>
  );
};

export default ViewAll;
