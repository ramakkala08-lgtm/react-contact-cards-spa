import { useState } from "react";

// ContactForm is a reusable, controlled form.
// It does NOT know about the users array — it only knows how to
// collect input and hand a finished user object to its parent
// via the onAddUser callback prop.
function ContactForm({ onAddUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    occupation: "",
  });

  const [error, setError] = useState("");

  // Single handler for all inputs — uses the input's "name" attribute
  // to know which field in state to update.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    // Stop the browser from doing a full page reload / navigation
    event.preventDefault();

    // Basic validation — make sure required fields aren't empty
    const { name, email, phone, occupation } = formData;
    if (!name.trim() || !email.trim() || !phone.trim() || !occupation.trim()) {
      setError("Please fill in all fields before adding a user.");
      return;
    }

    // Build the user object
    const newUser = {
      id: Date.now(), // simple unique id for the key prop later
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      occupation: occupation.trim(),
    };

    // Send the new user up to App
    onAddUser(newUser);

    // Reset the form for the next entry
    setFormData({ name: "", email: "", phone: "", occupation: "" });
    setError("");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Ram"
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="e.g. ram@gmail.com"
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="e.g. 9876543210"
        />
      </div>

      <div className="form-group">
        <label htmlFor="occupation">Occupation</label>
        <input
          id="occupation"
          type="text"
          name="occupation"
          value={formData.occupation}
          onChange={handleChange}
          placeholder="e.g. Student"
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="add-user-btn">
        Add User
      </button>
    </form>
  );
}

export default ContactForm;
