import { useState } from "react";

function Profile({ name, role }) {
  const [isFollowing, setIsFollowing] = useState(false);

  function handleClick() {
    setIsFollowing(!isFollowing);
  }

  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>

      <button onClick={handleClick}>
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default Profile;