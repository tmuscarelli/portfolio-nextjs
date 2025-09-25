const tracks = [
  { url: "https://soundcloud.com/fractalboom/bass-quake-2", title: "Bass Quake 2" },
  { url: "https://soundcloud.com/fractalboom/ramada-in-the-desert", title: "Ramada in the Desert" },
  { url: "https://soundcloud.com/fractalboom/up-the-mountain", title: "Up The Mountain" },
  { url: "https://soundcloud.com/fractalboom/spread-your-wings-remix", title: "Spread Your Wings Remix" },
  { url: "https://soundcloud.com/fractalboom/whirlwind-3", title: "Whirlwind 3" },
  { url: "https://soundcloud.com/fractalboom/bottled-energy", title: "Bottled Energy" },
  { url: "https://soundcloud.com/fractalboom/fountain-of-light", title: "Fountain of Light" },
  { url: "https://soundcloud.com/fractalboom/saguaro-sunrise", title: "Saquaro Sunrise" },
  { url: "https://soundcloud.com/fractalboom/born-to-roll-again", title: "Born To Roll" },
  { url: "https://soundcloud.com/fractalboom/elephant-in-the-flowerbed-remix", title: "Elephant in the Flowerbed Remix" },
  { url: "https://soundcloud.com/fractalboom/bass-quake-3", title: "Bass Quake 3" },
  { url: "https://soundcloud.com/fractalboom/fountain-of-light-remix", title: "Fountain of Light Remix" },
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


