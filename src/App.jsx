import { useState } from "react";
import ContactForm from "./components/ContactForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  // Central state: array of all users (contact cards)
  const [users, setUsers] = useState([]);

  // Callback passed down to ContactForm.
  // ContactForm calls this with a new user object when the form is submitted.
  const addUser = (user) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  };

  return (
    <div className="app-container">
      <h1>Contact Cards</h1>
      <p className="subtitle">Add a user below and their contact card will appear instantly.</p>

      {/* ContactForm only needs to know HOW to send data back up (addUser) */}
      <ContactForm onAddUser={addUser} />

      {/* UserList only needs the current list of users to render */}
      <UserList users={users} />
    </div>
  );
}

export default App;
