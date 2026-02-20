import Loader from "../../components/common/Loader";
import Message from "../../components/common/Message";
import useFetch from "../../hooks/useFetch";

const PaintData = () => {
  const { data, loading, error } = useFetch(
    "http://localhost:4003/api/transactions/history"
  );

  if (loading) {
    return (
      <tr>
        <td colSpan="7" align="center">
          <Loader />
        </td>
      </tr>
    );
  }

  if (error) {
    return (
      <tr>
        <td colSpan="7" align="center">
          <Message type="error" text={error} />
        </td>
      </tr>
    );
  }

  if (!data || data.transactions.length === 0) {
    return (
      <tr>
        <td colSpan="7" align="center">
          No transactions found
        </td>
      </tr>
    );
  }

  return (
    <>
      {data.transactions.map((tx, index) => {
        const isDebit = tx.type === "DEBIT";

        return (
          <tr
            key={tx.id}
            className={index % 2 === 0 ? "table-row-alt" : ""}
          >
            <td className="history-cell">
              {new Date(tx.date).toLocaleString()}
            </td>

            <td className="history-cell">
              TXN{tx.id}
            </td>

            <td
              className={`history-cell ${
                isDebit ? "transaction-debit" : "transaction-credit"
              }`}
            >
              {isDebit ? "Debit" : "Credit"}
            </td>

            <td className="history-cell">
              {tx.counterparty}
            </td>

            <td className="amount-cell">
              {isDebit ? "- " : "+ "}
              {tx.amount.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </td>

            <td
              className={`history-cell ${
                tx.status === "SUCCESS"
                  ? "status-success"
                  : tx.status === "PENDING"
                  ? "status-pending"
                  : "status-failed"
              }`}
            >
              {tx.status}
            </td>

            <td className="history-cell">
              {tx.remarks || "-"}
            </td>
          </tr>
        );
      })}
    </>
  );
};

export default PaintData;
