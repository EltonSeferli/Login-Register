import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();
  const getErrorForField = (fieldName) => {
    const error = errors.find((err) => err.param === fieldName);
    return error ? error.msg : "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors([]); // Clear previous errors
    axios
      .post("http://localhost:5050/api/auth/register", form)
      .then((res) => {
        localStorage.setItem("current_user", JSON.stringify(res.data.user));
        localStorage.setItem("token", JSON.stringify(res.data.token));
        navigate("/");
      })
      .catch((err) => {
        console.log(err.response);
        setErrors([
          err.response?.data?.errors
            ? err.response?.data?.errors
            : err.response?.data,
        ]);
        console.log(errors);
      });
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit}>
        <h1 className="auth-title">Create an Account!</h1>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        {getErrorForField("name") && (
          <div className="error_msg">{getErrorForField("name")}</div>
        )}
        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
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
          value={form.password}
          onChange={handleChange}
        />
        {getErrorForField("password") && (
          <div className="error_msg">{getErrorForField("password")}</div>
        )}
        {getErrorForField("general") && (
          <div className="error_msg">{getErrorForField("general")}</div>
        )}
        <a href="/login">I already have an account</a>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
