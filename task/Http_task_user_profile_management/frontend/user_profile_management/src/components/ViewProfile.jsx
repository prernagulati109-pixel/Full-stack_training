function ViewProfile({ user }) {
  return (
    <div className="card">
      <h2>Profile</h2>

      {user ? (
        <>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Age:</b> {user.age}</p>
          <p><b>Role:</b> {user.role}</p>
        </>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
}

export default ViewProfile;