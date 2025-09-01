import React, { useState, useEffect } from "react";
import ContactList from "./ContactList.js";
import "./App.css";

function App() {
  //date and time
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  //contact app
  //state input name and phone
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  //state contact list
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  //save in localstorage
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  //add contact
  const addContact = () => {
    if (name.trim() === "" || phone.trim() === "") return;
    const newContact = { name, phone };
    setContacts([...contacts, newContact]);
    setName("");
    setPhone("");
  };

  //delete contact
  const deleteContact = (index) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  return (
    <div className="App">
      <h1>{date.toLocaleString()}</h1>
      <h1>📞 Contact Manager</h1>
      <input
        placeholder="Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Phone"
        type="number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={addContact}>Add</button>
      {/** Truyền contacts và deleteContact xuống ContactList */}
      <ContactList contacts={contacts} deleteContact={deleteContact} />
    </div>
  );
}

export default App;
