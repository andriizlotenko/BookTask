export default function BookTable({ contacts, startEdit }) {
  return (
    <table
      border="1"
      cellPadding="5"
      style={{ width: "100%", textAlign: "left" }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {contacts.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              No data to display
            </td>
          </tr>
        ) : (
          contacts.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.firstName}</td>
              <td>{c.lastName}</td>
              <td>{c.phone}</td>
              <td>
                <button onClick={() => startEdit(c)}>Edit</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
