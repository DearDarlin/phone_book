import React, { useState } from "react";

export const FacilityPhoneBook = ({ users, deleteUser, editUser }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editedUser, setEditedUser] = useState({});

  const startEdit = (index, user) => {
    setEditIndex(index);
    setEditedUser(user);
  };

  const handleChange = (e) => {
    setEditedUser({
      ...editedUser,
      [e.target.name]: e.target.value,
    });
  };

  const saveEdit = (index) => {
    editUser(index, editedUser);
    setEditIndex(null);
  };

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {users.map((u, index) => (
        <li
          key={index}
          style={{ borderBottom: "1px solid #918a8aff", padding: "10px" }}
        >
          {editIndex === index ? (
            <>
              <input
                name="firstName"
                value={editedUser.firstName}
                onChange={handleChange}
              />
              <input
                name="secondName"
                value={editedUser.secondName}
                onChange={handleChange}
              />
              <input
                name="email"
                value={editedUser.email}
                onChange={handleChange}
              />
              <input
                name="phone"
                value={editedUser.phone}
                onChange={handleChange}
              />
              <button onClick={() => saveEdit(index)}>SAVE</button>
            </>
          ) : (
            <>
              <p>
                <b>
                  {u.firstName} {u.secondName}
                </b>
                <br />
                Email📧 {u.email}
                <br />
                Phone📱 {u.phone}
              </p>
              <button onClick={() => startEdit(index, u)}>✏️</button>
              <button onClick={() => deleteUser(index)}>🗑️</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};
