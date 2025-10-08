import React, { useState } from "react";
import BookForm from "./BookForm";
import BookTable from "./BookTable";
import SearchInput from "./SearchInput";

export default function AddressBook() {
  const [contacts, setContacts] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddOrEdit = () => {
    const errs = {};
    if (!firstName.trim()) errs.firstName = "The first name is required";
    if (!lastName.trim()) errs.lastName = "The last name is required";
    if (!phone.trim()) errs.phone = "The phone is required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editId) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === editId ? { ...c, firstName, lastName, phone } : c
        )
      );
      setEditId(null);
    } else {
      setContacts((prev) => [
        ...prev,
        { id: Date.now(), firstName, lastName, phone },
      ]);
    }

    setFirstName("");
    setLastName("");
    setPhone("");
    setErrors({});
  };

  const startEdit = (c) => {
    setEditId(c.id);
    setFirstName(c.firstName);
    setLastName(c.lastName);
    setPhone(c.phone);
  };

  const filteredContacts = contacts.filter((c) =>
    [c.firstName, c.lastName, c.phone]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Address Book</h2>
      <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <BookForm
        firstName={firstName}
        lastName={lastName}
        phone={phone}
        setFirstName={setFirstName}
        setLastName={setLastName}
        setPhone={setPhone}
        errors={errors}
        handleAddOrEdit={handleAddOrEdit}
        editId={editId}
      />
      <BookTable contacts={filteredContacts} startEdit={startEdit} />
    </div>
  );
}
