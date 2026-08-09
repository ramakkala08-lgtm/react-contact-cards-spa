import ContactCard from "./ContactCard";

// UserList is the PARENT component for all contact cards.
// It receives the users array as a prop and is responsible for
// turning that array into a list of <ContactCard /> elements.
function UserList({ users }) {
  if (users.length === 0) {
    return (
      <div className="user-list">
        <p className="empty-message">No users added yet.</p>
      </div>
    );
  }

  return (
    <div className="user-list">
      <h2>Users ({users.length})</h2>
      <div className="card-grid">
        {users.map((user) => (
          // key is required by React whenever rendering a list —
          // it must be unique and stable per item.
          <ContactCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UserList;
