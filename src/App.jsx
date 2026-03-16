import { useEffect, useState } from "react";

function App() {

  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // GET users
  useEffect(() => {
    fetch("http://localhost:8080/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);

  // POST user
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8080/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    })
    .then(res => res.json())
    .then(data => {
      setUsers([...users, data]);
      setName("");
      setEmail("");
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: 20 }}>

      <form onSubmit={handleSubmit}>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        /><br /><br />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        /><br /><br />

        <button>Add User</button>

      </form>

      <h2>Users</h2>

      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} - {u.email}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
