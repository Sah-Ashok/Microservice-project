import Loader from "../../components/common/Loader";
import Message from "../../components/common/Message";
import useFetch from "../../hooks/useFetch";

const PaintUserData = () => {
  const { data, loading, error } = useFetch(
    "http://localhost:4001/api/accounts/AllUsers"
  );

  if (loading) {
    return (
      <tbody>
        <tr>
          <td colSpan="8" align="center">
            <Loader />
          </td>
        </tr>
      </tbody>
    );
  }

  if (error) {
    return (
      <tbody>
        <tr>
          <td colSpan="8" align="center">
            <Message type="error" text={error} />
          </td>
        </tr>
      </tbody>
    );
  }

  if (!data || data.accounts.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan="8" align="center">
            No users found
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {data.accounts.map((user, index) => (
        <tr
          key={user.id}
          className={index % 2 === 0 ? "table-row-alt" : ""}
        >
          <td className="account-cell">{user.id}</td>
          <td className="account-cell">{user.name}</td>
          <td className="account-cell">{user.email}</td>
          <td className="account-cell">{user.country}</td>
          <td className="account-cell">{user.profession}</td>
          <td className="balance-cell">
            {user.balance.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </td>
          <td
            className={`account-cell ${
              user.status === "ACTIVE"
                ? "status-success"
                : user.status === "PENDING"
                ? "status-pending"
                : "status-inactive"
            }`}
          >
            {user.status}
          </td>
          <td className="actions-cell">
            <button className="btn-small primary">View</button>
            <button className="btn-small warning">Edit</button>
          </td>
        </tr>
      ))}
    </tbody>
  );
};

export default PaintUserData;
