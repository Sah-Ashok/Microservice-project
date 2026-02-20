import './Approve.css';

const Approve = () => {
  return (
    <center>
      <table border="1" width="95%" cellPadding="10">
        <tbody>
          <tr>
            <td align="center">
              <h1>ZENO Bank - Admin Panel</h1>
            </td>
          </tr>
          <tr>
            <td>
              <table width="100%">
                <tbody>
                  <tr>
                    <td>
                      <b>Admin:</b> admin@ZENObank.com
                    </td>
                    <td align="right">
                      <button className="logout-btn">Logout</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center">
              <a href="Admin_Dashboard.html">Dashboard</a> &nbsp;&nbsp;
              <a href="View_All.html">All Accounts</a> &nbsp;&nbsp;
              <a href="#">Manage Users</a> &nbsp;&nbsp;
              <a href="Approve.html" className="active-link">
                <b>Pending Approvals</b>
              </a>
              &nbsp;&nbsp;
              <a href="#">Reports</a> &nbsp;&nbsp;
              <a href="#">Settings</a>
            </td>
          </tr>
          <tr>
            <td align="center">
              <h2 className="page-heading">PENDING ACCOUNT APPROVALS</h2>
            </td>
          </tr>
          <tr>
            <td align="center">
              <table
                border="2"
                cellPadding="12"
                align="center"
                width="98%"
                className="approvals-table"
              >
                <thead>
                  <tr className="table-header">
                    <th>Application ID</th>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Country</th>
                    <th>Profession</th>
                    <th>Contact</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="table-row-alt">
                    <td className="approval-cell">APP001</td>
                    <td className="approval-cell">25 Jan 2026</td>
                    <td className="approval-cell">Amit Sharma</td>
                    <td className="approval-cell">amit@gmail.com</td>
                    <td className="approval-cell">India</td>
                    <td className="approval-cell">Software Developer</td>
                    <td className="approval-cell">9876543210</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="approval-cell">APP002</td>
                    <td className="approval-cell">25 Jan 2026</td>
                    <td className="approval-cell">Lisa Wong</td>
                    <td className="approval-cell">lisa@gmail.com</td>
                    <td className="approval-cell">Malaysia</td>
                    <td className="approval-cell">Business Analyst</td>
                    <td className="approval-cell">9123456789</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                  <tr className="table-row-alt">
                    <td className="approval-cell">APP003</td>
                    <td className="approval-cell">24 Jan 2026</td>
                    <td className="approval-cell">Robert Brown</td>
                    <td className="approval-cell">robert@gmail.com</td>
                    <td className="approval-cell">Australia</td>
                    <td className="approval-cell">Marketing Manager</td>
                    <td className="approval-cell">9234567890</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="approval-cell">APP004</td>
                    <td className="approval-cell">24 Jan 2026</td>
                    <td className="approval-cell">Sneha Reddy</td>
                    <td className="approval-cell">sneha@gmail.com</td>
                    <td className="approval-cell">India</td>
                    <td className="approval-cell">Graphic Designer</td>
                    <td className="approval-cell">9345678901</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                  <tr className="table-row-alt">
                    <td className="approval-cell">APP005</td>
                    <td className="approval-cell">23 Jan 2026</td>
                    <td className="approval-cell">James Miller</td>
                    <td className="approval-cell">james@gmail.com</td>
                    <td className="approval-cell">USA</td>
                    <td className="approval-cell">Consultant</td>
                    <td className="approval-cell">9456789012</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="approval-cell">APP006</td>
                    <td className="approval-cell">23 Jan 2026</td>
                    <td className="approval-cell">Ananya Singh</td>
                    <td className="approval-cell">ananya@gmail.com</td>
                    <td className="approval-cell">India</td>
                    <td className="approval-cell">Teacher</td>
                    <td className="approval-cell">9567890123</td>
                    <td className="approval-actions-cell">
                      <button className="btn-approve">Approve</button>
                      <button className="btn-reject">Reject</button>
                      <button className="btn-view">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="approval-summary">
                <b>Total Pending Applications: 6</b>
              </p>
              <div className="approval-actions-bottom">
                <button className="btn-success btn-approve-all">
                  Approve All
                </button>
                <button className="btn-primary">Refresh List</button>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <b>Contact Us:</b>
              <br />
              <br />
              ZENO Bank Systems,
              <br />
              Mumbai, Maharashtra, India
            </td>
          </tr>
        </tbody>
      </table>
    </center>
  );
};

export default Approve;
