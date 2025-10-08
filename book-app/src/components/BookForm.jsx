export default function BookForm({
  firstName,
  lastName,
  phone,
  setFirstName,
  setLastName,
  setPhone,
  errors,
  handleAddOrEdit,
  editId
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <div>
        <input
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        {errors.firstName && (
          <span style={{ color: "red", marginLeft: "5px" }}>
            {errors.firstName}
          </span>
        )}
      </div>
      <div>
        <input
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        {errors.lastName && (
          <span style={{ color: "red", marginLeft: "5px" }}>
            {errors.lastName}
          </span>
        )}
      </div>
      <div>
        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {errors.phone && (
          <span style={{ color: "red", marginLeft: "5px" }}>
            {errors.phone}
          </span>
        )}
      </div>
      <button onClick={handleAddOrEdit} style={{ marginTop: "5px" }}>
        {editId ? "Save" : "Add"}
      </button>
    </div>
  );
}
