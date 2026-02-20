import './AdminDashboard.css';

const AdminDashboard = () => {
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
              <a href="Admin_Dashboard.html" className="active-link">
                <b>Dashboard</b>
              </a>
              
              <a href="View_All.html">All Accounts</a> 
              <a href="#">Manage Users</a> 
              <a href="#">Pending Approvals</a> 
              <a href="#">Reports</a> 
              <a href="#">Settings</a>
            </td>
          </tr>
          <tr>
            <td align="center">
              <h2 className="page-heading">ADMIN DASHBOARD</h2>
            </td>
          </tr>
          <tr>
            <td>
              <table width="100%" cellPadding="10" className="stats-container">
                <tbody>
                  <tr>
                    <td width="25%" align="center">
                      <table
                        width="100%"
                        border="2"
                        cellPadding="20"
                        className="stat-card-green"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="stat-title-green">
                                Total Accounts
                              </h3>
                              <h1 className="stat-value-green">1,245</h1>
                              <p className="stat-description">Active Users</p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="25%" align="center">
                      <table
                        width="100%"
                        border="2"
                        cellPadding="20"
                        className="stat-card-blue"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="stat-title-blue">Total Balance</h3>
                              <h1 className="stat-value-blue">₹ 45.2 Cr</h1>
                              <p className="stat-description">
                                In All Accounts
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="25%" align="center">
                      <table
                        width="100%"
                        border="2"
                        cellPadding="20"
                        className="stat-card-yellow"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="stat-title-orange">
                                Today's Transactions
                              </h3>
                              <h1 className="stat-value-orange">358</h1>
                              <p className="stat-description">Completed</p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="25%" align="center">
                      <table
                        width="100%"
                        border="2"
                        cellPadding="20"
                        className="stat-card-red"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="stat-title-red">
                                Pending Approvals
                              </h3>
                              <h1 className="stat-value-red">23</h1>
                              <p className="stat-description">Needs Action</p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center">
              <h3 className="section-heading">Recent Activities</h3>
            </td>
          </tr>
          <tr>
            <td>
              <table
                border="2"
                cellPadding="12"
                width="100%"
                className="activities-table"
              >
                <thead>
                  <tr className="table-header-12">
                    <th>Time</th>
                    <th>Activity Type</th>
                    <th>User</th>
                    <th>Details</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="table-row-alt">
                    <td className="activity-cell">10:30 AM</td>
                    <td className="activity-cell">New Account</td>
                    <td className="activity-cell">rajesh@gmail.com</td>
                    <td className="activity-cell">
                      Account opened successfully
                    </td>
                    <td className="activity-cell status-success">Completed</td>
                  </tr>
                  <tr>
                    <td className="activity-cell">10:15 AM</td>
                    <td className="activity-cell">Transaction</td>
                    <td className="activity-cell">priya@gmail.com</td>
                    <td className="activity-cell">
                      Transfer ₹5,000 to john@gmail.com
                    </td>
                    <td className="activity-cell status-success">Success</td>
                  </tr>
                  <tr className="table-row-alt">
                    <td className="activity-cell">09:45 AM</td>
                    <td className="activity-cell">Loan Application</td>
                    <td className="activity-cell">sarah@gmail.com</td>
                    <td className="activity-cell">
                      Home loan application submitted
                    </td>
                    <td className="activity-cell status-pending">Pending</td>
                  </tr>
                  <tr>
                    <td className="activity-cell">09:20 AM</td>
                    <td className="activity-cell">Update Profile</td>
                    <td className="activity-cell">mike@gmail.com</td>
                    <td className="activity-cell">
                      Contact information updated
                    </td>
                    <td className="activity-cell status-success">Completed</td>
                  </tr>
                  <tr className="table-row-alt">
                    <td className="activity-cell">08:55 AM</td>
                    <td className="activity-cell">Transaction</td>
                    <td className="activity-cell">david@gmail.com</td>
                    <td className="activity-cell">
                      Failed transaction - Insufficient funds
                    </td>
                    <td className="activity-cell status-failed">Failed</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center">
              <h3 className="section-heading">Quick Actions</h3>
              <div className="quick-actions">
                <button className="btn-success action-button">
                  Approve Accounts
                </button>
                <button className="btn-primary action-button">
                  View All Users
                </button>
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

export default AdminDashboard;
