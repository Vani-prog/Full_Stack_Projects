import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from '../../back_arrow_icon.png';

function Player() {
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzOTk0ZGE5OGRjMmJjMWZkM2Y4NTljZDRhOWFmYTcyNCIsIm5iZiI6MTc1MzAwMTQwNi4yNzEwMDAxLCJzdWIiOiI2ODdjYWRiZTUwZWFmNjYyNTIyNDQzOGQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.fVgQ2K9pXvTbi-OeBlBY7t3apXykDWqY_TUQN4e-tIE'
    }
  };

  useEffect(() => {
    const movieId = 1087192; // You can replace this with dynamic movie ID

    fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        const videoData = res.results?.find(
          (vid) => vid.site === 'YouTube' && (vid.type === 'Trailer' || vid.type === 'Teaser')
        );

        let formattedData;

        if (videoData) {
          formattedData = {
            name: videoData.name,
            key: videoData.key,
            published_at: videoData.published_at,
            type: videoData.type
          };
        } else {
          // fallback video
          formattedData = {
            name: "Fallback Trailer",
            key: "dQw4w9WgXcQ", // Example: Rickroll (change if needed)
            published_at: "2025-07-26",
            type: "Trailer"
          };
        }

        setApiData(formattedData);

        // Optional: Save to MongoDB
        fetch("http://localhost:5000/api/videos/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formattedData)
        })
          .then(res => res.json())
          .then(data => console.log("Saved to DB:", data))
          .catch(err => console.error("Error saving:", err));
      })
      .catch(err => console.error("TMDB API error:", err));
  }, []);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="back" />

      {apiData?.key ? (
        <iframe
          width="90%"
          height="90%"
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title={apiData.name}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <p style={{ color: "white", fontSize: "1.2rem" }}>🎬 Trailer not available</p>
      )}

      {apiData && (
        <div className="player-info">
          <p>{apiData.published_at?.slice(0, 10)}</p>
          <p>{apiData.name}</p>
        </div>
      )}
    </div>
  );
}

export default Player;
