import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function getErrorForField(name) {
    let error = errors.find((err) => err.param === name);
    return error ? error?.msg : "";
  }

  function handeSubmit(e) {
    e.preventDefault();
    setErrors([]);
    axios
      .post("http://localhost:5050/api/auth/login", form)
      .then((res) => {
        localStorage.setItem("current_user", JSON.stringify(res.data.user));
        localStorage.setItem("token", JSON.stringify(res.data.token));
        navigate("/");
      })
      .catch((err) => {
        if (err.response?.data?.errors) {
          setErrors(err.response?.data?.errors);
        } else {
          setErrors([{ param: "general", msg: "Network error occurred" }]);
        }
      });
  }
  return (
    <div className="auth-container">
      <form onSubmit={handeSubmit}>
        <h1 className="auth-title">Welcome back!</h1>
        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        {getErrorForField("email") && (
          <div className="error_msg">{getErrorForField("email")}</div>
        )}
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
        {getErrorForField("password") && (
          <div className="error_msg">{getErrorForField("password")}</div>
        )}
        {getErrorForField("general") && (
          <div className="error_msg">{getErrorForField("general")}</div>
        )}
        <a href="/register">Don't have an account?</a>
        <button type="submit">Log in</button>
      </form>
    </div>
  );
}

export default Login;
