import React from "react";
import { Link } from "react-router-dom";

const Logo = React.memo(() => {
  return (
    <Link to="/" className="logo" aria-label="Go to homepage">
      <img
        src="/Recello_logo.png"
        alt="Recello marketplace logo"
        loading="eager"
        decoding="async"
      />
    </Link>
  );
});

export default Logo;