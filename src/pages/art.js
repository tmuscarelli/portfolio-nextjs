const tracks = [
  { url: "https://soundcloud.com/fractalboom/up-the-mountain", title: "Up The Mountain" },
  { url: "https://soundcloud.com/fractalboom/thunder-circle", title: "Thunder Circle" },
  { url: "https://soundcloud.com/fractalboom/whirlwind-3", title: "Whirlwind 3" },
  // ... add all tracks
];

export default function Art() {
  return (
    <div style={{ padding: "2rem" }}>
	<h1>Art Projects</h1>
	<h3>Using React and NextJS to show some of my  music on SoundCloud:</h3>
	  <br/>
	<p>Responsive grid: </p>
	  <div className="tracks-grid">
      {tracks.map((track, i) => (
	<div className="track" key={i}>
          <iframe
            width="100%"
            height="100"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
              track.url
            )}&color=%23ff5500&auto_play=false`}
	    title={`SoundCloud track ${i+1}`}
          ></iframe>
        </div>
      ))}
	</div>

	  <div><br/><hr/></div>
	<p>Horizontal scroll: </p>
<div className="tracks-carousel">
  {tracks.map((track, i) => (
    <div className="carousel-track" key={i}>
      <p className="track-title">{track.title}</p>
      <iframe
        width="400"
        height="120"
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
          track.url
        )}&color=%23ff5500&auto_play=false`}
        title={track.title}
      ></iframe>
    </div>
  ))}
</div>

    </div>

  );
}


