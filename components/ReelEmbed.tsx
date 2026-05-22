'use client';

import styles from '../app/page.module.css';

interface ReelEmbedProps {
  url: string;
}

export default function ReelEmbed({ url }: ReelEmbedProps) {
  // Encode the URL for the Facebook plugin
  const encodedUrl = encodeURIComponent(url);
  const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodedUrl}&show_text=0&t=0`;

  return (
    <div className={styles.reelContainer}>
      <div className={styles.reelWrapper}>
        <iframe
          src={embedUrl}
          className={styles.reelIframe}
          scrolling="no"
          allowFullScreen={true}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        ></iframe>
      </div>
    </div>
  );
}
