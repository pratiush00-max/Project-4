import { useState } from "react";

export default function Card({ title }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">
      <h2>{title}</h2>

      <p>{liked ? "Liked" : "Not Liked"}</p>

      <button onClick={() => setLiked(!liked)}>
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
}
