import React, { useEffect, useState } from "react";

function Home() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("current_user")));
  }, []);
  return (
    <div>
      <h1>Home</h1>
      <div>
        <h3>User: {user.name}</h3>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
}

export default Home;
