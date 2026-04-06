export default function Profile() {
  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
      }}
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="profile"
        style={{
          width: "100px",
          borderRadius: "50%",
          marginBottom: "15px",
        }}
      />

      <h2>Guest User</h2>
      <p style={{ color: "gray" }}>guest@email.com</p>

      <div style={{ marginTop: "20px" }}>
        <button
          style={{
            padding: "10px 20px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Edit Profile
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <button
          style={{
            padding: "10px 20px",
            border: "1px solid red",
            background: "white",
            color: "red",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
