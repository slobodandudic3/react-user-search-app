import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Greska:", error);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">API Pretraga Korisnika</h1>

      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Pretrazi po imenu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="loading">Ucitavanje...</p>
      ) : (
        <ul className="user-list">
          {filteredUsers.map((user) => (
            <div key={user.id}>
              <li
                className={`user-item ${
                  selectedUser?.id === user.id ? "active" : ""
                }`}
                onClick={() => setSelectedUser(user)}
              >
                <p className="user-name">{user.name}</p>
                <p>{user.email}</p>
                <p className="user-city">{user.address.city}</p>
              </li>

              {selectedUser?.id === user.id && (
                <div className="user-details">
                  <p><strong>Telefon:</strong> {user.phone}</p>
                  <p><strong>Kompanija:</strong> {user.company.name}</p>
                  <p><strong>Website:</strong> {user.website}</p>
                </div>
              )}
            </div>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;