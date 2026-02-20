import "./Home.css";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

const Home = () => {


  return (
<>
         <Header></Header>
          
          <tr>
            <td>
              <table width="100%" cellPadding="20">
                <tbody>
                  <tr>
                    <td width="33%" align="center">
                      <table
                        width="90%"
                        border="2"
                        cellPadding="20"
                        className="card-table-blue"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="card-heading-blue">
                                Open Account
                              </h3>
                              <p className="card-description">
                                Start your banking journey with us. Quick and
                                easy account opening process.
                              </p>
                              <button
                                onClick={() =>
                                  (window.location.href = "New_Account.html")
                                }
                                className="btn-primary"
                              >
                                Get Started
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="33%" align="center">
                      <table
                        width="90%"
                        border="2"
                        cellPadding="20"
                        className="card-table-green"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="card-heading-green">
                                Transfer Money
                              </h3>
                              <p className="card-description">
                                Send money instantly to anyone, anywhere. Safe
                                and secure transactions.
                              </p>
                              <button
                                onClick={() =>
                                  (window.location.href = "Transaction.html")
                                }
                                className="btn-success"
                              >
                                Transfer Now
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td width="33%" align="center">
                      <table
                        width="90%"
                        border="2"
                        cellPadding="20"
                        className="card-table-yellow"
                      >
                        <tbody>
                          <tr>
                            <td align="center">
                              <h3 className="card-heading-orange">
                                View History
                              </h3>
                              <p className="card-description">
                                Track all your transactions and manage your
                                account activities.
                              </p>
                              <button
                                onClick={() =>
                                  (window.location.href = "My_History.html")
                                }
                                className="btn-warning"
                              >
                                View History
                              </button>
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
            <td align="center" className="features-section">
              <h3 className="features-heading">Why Choose ZENO Bank?</h3>
              <table width="80%" cellPadding="15">
                <tbody>
                  <tr>
                    <td width="25%" align="center">
                      <h4 className="feature-icon-blue">🔒 Secure</h4>
                      <p className="feature-text">
                        Bank-grade security for all transactions
                      </p>
                    </td>
                    <td width="25%" align="center">
                      <h4 className="feature-icon-green">⚡ Fast</h4>
                      <p className="feature-text">
                        Instant money transfers 24/7
                      </p>
                    </td>
                    <td width="25%" align="center">
                      <h4 className="feature-icon-yellow">💰 Trusted</h4>
                      <p className="feature-text">
                        Millions of satisfied customers
                      </p>
                    </td>
                    <td width="25%" align="center">
                      <h4 className="feature-icon-red">🌐 Global</h4>
                      <p className="feature-text">Banking services worldwide</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
       <Footer></Footer>
    </>
  );
};

export default Home;
