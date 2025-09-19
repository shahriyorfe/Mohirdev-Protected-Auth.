import { useContext, useState } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login, signup } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      signup(username, password);
      alert("Ro‘yxatdan o‘tildi! Endi login qiling.");
      setIsSignup(false);
    } else {
      const success = login(username, password);
      if (success) {
        navigate("/");
      } else {
        alert("Login yoki parol noto‘g‘ri!");
      }
    }
  };

  return (
    <div className="login-wrapper">
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
      </form>
      <p className="Btn-login">
        {isSignup
          ? "Oldin ro'yxatdan o'tgan bo'lsangiz Login tugmasini bosing"
          : "Oldin ro'yxatdan o'tmagan bo'lsangiz Sign Up tugmasini bosing"}
      </p>
      <button onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Login" : "Sign Up"}
      </button>
    </div>
  );
};

export default Login;
