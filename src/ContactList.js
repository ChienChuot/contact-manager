import React from "react";

function ContactList({ contacts, deleteContact }) {
  return (
    <ul>
      {contacts.map((c, index) => (
        <li key={index}>
          {c.name} - {c.phone}
          <button onClick={(e) => deleteContact(index)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
