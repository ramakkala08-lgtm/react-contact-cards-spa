// ContactCard is a purely presentational, reusable component.
// It receives a single "user" object via props and just displays it.
// It never hardcodes user data and knows nothing about state or
// where the data came from.
function ContactCard({ user }) {
  return (
    <div className="contact-card">
      <h3 className="contact-name">{user.name}</h3>
      <p>
        <span className="label">Email:</span> {user.email}
      </p>
      <p>
        <span className="label">Phone:</span> {user.phone}
      </p>
      <p>
        <span className="label">Occupation:</span> {user.occupation}
      </p>
    </div>
  );
}

export default ContactCard;
