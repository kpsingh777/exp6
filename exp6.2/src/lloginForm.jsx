import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.(com|in|[a-zA-Z]{2,})$/;

    if (!emailPattern.test(email)) {
      newErrors.email = "Enter valid email";
      isValid = false;
    }

    if (!/^[A-Z]/.test(password)) {
      newErrors.password = "Password must start with capital letter";
      isValid = false;
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Must contain number";
      isValid = false;
    } else if (!/[!@#$%^&*]/.test(password)) {
      newErrors.password = "Must contain special character";
      isValid = false;
    } else if (password.length < 5) {
      newErrors.password = "Minimum 5 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Success ✅");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Login Form</h2>

        <form onSubmit={handleSubmit}>
          <div>
            <input
              style={styles.input}
              type="text"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <div style={styles.error}>{errors.email}</div>}
          </div>

          <div style={{ marginTop: "15px" }}>
            <input
              style={styles.input}
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <div style={styles.error}>{errors.password}</div>
            )}
          </div>

          <button style={styles.button} type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  container: {
    width: "350px",
    padding: "30px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  error: {
    color: "red",
    fontSize: "13px",
    marginTop: "5px",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default LoginForm;