import { useEffect, useState } from "react";

export default function PhotosPage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPhotos() {
      try {
        const res = await fetch("http://3.22.6.53/drupal/jsonapi/node/photo");
        const data = await res.json();

        const fetchedPhotos = [];

        for (const node of data.data) {
          let imageUrl = null;

          // Step 1: fetch related media entity
          const mediaLink = node.relationships.field_photo_image?.links?.related?.href;
          if (mediaLink) {
            try {
              const mediaRes = await fetch(mediaLink);
              const mediaData = await mediaRes.json();

              // Step 2: fetch actual file entity
              const fileLink = mediaData.data.relationships.field_media_image?.links?.related?.href;
              if (fileLink) {
                const fileRes = await fetch(fileLink);
                const fileData = await fileRes.json();

                imageUrl = fileData.data?.attributes?.uri?.url || null;

                // Fix relative URL
                if (imageUrl && imageUrl.startsWith("/")) {
                  imageUrl = `http://3.22.6.53${imageUrl}`;
                }
              }
            } catch (err) {
              console.error("Error fetching media/file for node:", node.id, err);
            }
          }

          fetchedPhotos.push({
            id: node.id,
            title: node.attributes.title,
            imageUrl,
          });
        }

        //console.log("Fetched Photos:", fetchedPhotos);
        setPhotos(fetchedPhotos);
      } catch (err) {
        console.error("Error fetching photos:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPhotos();
  }, []);

  if (loading) return <p>Loading photos…</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>My Photos</h1>
      {photos.length === 0 && <p>No photos found.</p>}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1rem",
        }}
      >
        {photos.map((photo) => (
          <div key={photo.id} style={{ border: "1px solid #ddd", padding: "1rem" }}>
            {photo.imageUrl ? (
              <img
                src={photo.imageUrl}
                alt={photo.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            ) : (
              <p>No image</p>
            )}
            <h3>{photo.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

