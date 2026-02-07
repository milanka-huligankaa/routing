import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LogIn() {
  const [password, setPassword] = useState("");
  const [user, setUser] = useState("");

  const navigate = useNavigate();

  function handleUserChange(e) {
    setUser(e.target.value);
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (user === "" || password === "") {
      alert("Пожалуйста, заполните все поля!");
      return;
    } else {
      localStorage.setItem("token", "1111");
      navigate("/about");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="User"
          value={user}
          onChange={handleUserChange}
        />
        <input
          type="text"
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
        />
        <button onClick={handleSubmit}>Log In</button>
      </form>
    </div>
  );
}

export default LogIn;
