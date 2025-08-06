import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../back_arrow_icon.png'

function Player() {

  const [apiData,setApiData] = useState({
    name:"",
    key:"",
    published_at: "",
    typeof: ""
  })


  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzOTk0ZGE5OGRjMmJjMWZkM2Y4NTljZDRhOWFmYTcyNCIsIm5iZiI6MTc1MzAwMTQwNi4yNzEwMDAxLCJzdWIiOiI2ODdjYWRiZTUwZWFmNjYyNTIyNDQzOGQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.fVgQ2K9pXvTbi-OeBlBY7t3apXykDWqY_TUQN4e-tIE'
  }
};

useEffect(() => {
    fetch('https://api.themoviedb.org/3/movie/1087192/videos?language=en-US', options)
  .then(res => res.json())
  .then(res => { setApiData(res.results[0]);

  const formattedData = {
          name: videoData.name,
          key: videoData.key,
          published_at: videoData.published_at,
          type: videoData.type
        };

        setApiData(formattedData);

        // ✅ Save to your MongoDB backend
        fetch("http://localhost:5000/api/videos/add", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formattedData)
        })
          .then((res) => res.json())
          .then((data) => console.log("Saved to DB:", data))
          .catch((err) => console.error("Error saving:", err));
      })
        .catch(err => console.error(err));
},[])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt=""/>
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className='player-info'>
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player
