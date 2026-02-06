import React from "react";
import "./homepage.css";

const Homepage = ({ setLoginUser, user }) => {
    console.log(user)
  return (
    <div className="homepage">
<h1>
  Hello <span className="username">{user?.name}</span> Welcome 🎉
</h1>

      <div className="button" onClick={() => setLoginUser({})}>
        Logout
      </div>
    </div>
  );
};

export default Homepage;
