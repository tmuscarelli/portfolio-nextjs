// pages/photos.js
import { useState, useEffect } from "react";
import styles from "../styles/Photos.module.css";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPhotos() {
      try {
        const res = await fetch("http://3.22.6.53/drupal/jsonapi/node/photo");
        const data = await res.json();

        const processedPhotos = await Promise.all(
          data.data.map(async node => {
            let imageUrl = null;
            const mediaId = node.relationships?.field_photo_image?.data?.id;

            if (mediaId) {
              // Fetch media object
              const mediaRes = await fetch(`http://3.22.6.53/drupal/jsonapi/media/image/${mediaId}`);
              const mediaData = await mediaRes.json();
              const fileId = mediaData.data.relationships?.field_media_image?.data?.id;

              if (fileId) {
                // Fetch file object to get URL
                const fileRes = await fetch(`http://3.22.6.53/drupal/jsonapi/file/file/${fileId}`);
                const fileData = await fileRes.json();
                if (fileData.data.attributes.uri?.url) {
                  // Final image URL
                  imageUrl = `http://3.22.6.53${fileData.data.attributes.uri.url}`;
                }
              }
            }

            return {
              id: node.id,
              title: node.attributes.title,
              imageUrl,
            };
          })
        );

        console.log("Processed Photos:", processedPhotos);
        setPhotos(processedPhotos);
      } catch (err) {
        console.error("Error fetching photos:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPhotos();
  }, []);

  if (loading) return <p style={{ padding: "16px" }}>Loading photos...</p>;

  return (
    <div className={styles.photoGrid}>
      {photos.length === 0 && <p>No Photos Found</p>}
      {photos.map(photo => (
        <div key={photo.id} className={styles.photoCard}>
          {photo.imageUrl ? (
            <a href={photo.imageUrl} target="_blank" rel="noopener noreferrer">
              <img src={photo.imageUrl} alt={photo.title} className={styles.photoThumb} />
            </a>
          ) : (
            <div className={styles.noImage}>No Image</div>
          )}
          <div className={styles.photoTitle}>{photo.title}</div>
        </div>
      ))}
    </div>
  );
}

