import { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Profile Page</h1>
      {user ? (
        <>
          <p>
            Xush kelibsiz, <b>{user.username}</b>!
          </p>
          <button className="login-logout" onClick={logout}>Logout</button>
        </>
      ) : (
        <Link to="/login">
          <button className="login-logout">Login</button>
        </Link>
      )}
    </div>
  );
};

export default Profile;
