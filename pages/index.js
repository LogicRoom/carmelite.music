import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import BackgroundCanvas from "../components/BackgroundCanvas";
import KitEmailForm from "../components/KitEmailForm";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import siteData from "../site-data.json";
import styles from "../styles/Home.module.css";

const SOCIAL_ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.23 8.23 0 0 0 4.76 1.51V6.87c-.34 0-.67-.06-1-.18Z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.54 12 3.54 12 3.54s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.62V8.38L15.88 12 9.6 15.62Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.54-1.5h1.65V4.62A22.5 22.5 0 0 0 14.3 4.5c-2.38 0-4.01 1.45-4.01 4.12v2.28H7.58V14h2.71v8h3.21Z" />
    </svg>
  ),
  soundcloud: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1.175 12.222c-.226 0-.41.202-.41.45v2.752c0 .248.184.45.41.45.227 0 .411-.202.411-.45v-2.752c0-.248-.184-.45-.411-.45Zm1.644-1.08c-.236 0-.427.202-.427.451v4.832c0 .249.191.45.427.45s.427-.201.427-.45v-4.832c0-.249-.19-.451-.427-.451Zm1.643.541c-.236 0-.427.202-.427.451v4.291c0 .249.191.45.427.45s.427-.201.427-.45v-4.291c0-.249-.191-.451-.427-.451Zm1.644-2.09c-.236 0-.427.202-.427.45v6.382c0 .249.191.45.427.45s.427-.201.427-.45v-6.382c0-.248-.191-.45-.427-.45Zm1.644-.635c-.236 0-.427.202-.427.451v7.016c0 .249.191.45.427.45s.427-.201.427-.45V9.409c0-.249-.191-.451-.427-.451Zm1.643.362c-.236 0-.427.202-.427.451v6.654c0 .249.191.45.427.45s.427-.201.427-.45V9.771c0-.249-.191-.451-.427-.451Zm1.644-1.53c-.236 0-.427.202-.427.45v8.185c0 .249.191.45.427.45s.427-.201.427-.45V8.24c0-.248-.191-.45-.427-.45Zm9.541 2.753c-.33 0-.647.067-.937.188a5.04 5.04 0 0 0-4.956-4.09c-.645 0-1.277.125-1.855.348a.435.435 0 0 0-.281.406v8.607c0 .248.198.449.442.45h7.587c1.611 0 2.917-1.324 2.917-2.955 0-1.631-1.306-2.954-2.917-2.954Z" />
    </svg>
  ),
};

function getSoundCloudEmbedUrl(track) {
  if (track.embedUrl) return track.embedUrl;
  return `https://w.soundcloud.com/player/?url=${encodeURIComponent(track.url)}&color=%23e3316f&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&show_artwork=false&visual=false`;
}

export default function Home() {
  useRevealOnScroll();
  const [subscribeOpen, setSubscribeOpen] = useState(false);

  const tracks = Array.isArray(siteData.tracks) ? siteData.tracks : [];
  const socials = Array.isArray(siteData.socials) ? siteData.socials : [];

  useEffect(() => {
    if (!subscribeOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSubscribeOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [subscribeOpen]);

  return (
    <div className="carmelite-page">
      <Head>
        <title>Carmelite | 90s House Edits</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Carmelite — 90s house edits. Download fresh 90s remixes every month."
        />
        <link rel="icon" type="image/png" href="/images/logo.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/logo.png" />
      </Head>

      <BackgroundCanvas />

      <main className={styles.wrapper}>
        <header className={styles.brandHeader}>
          <Link href="/" className={styles.logoLink}>
            <img
              src="/images/logo.png"
              alt="Carmelite Logo"
              className={styles.mainLogo}
              id="hero-logo"
            />
          </Link>
          <div className={styles.brandText}>
            <h1 className={styles.brandTitle}>
              Carmelite<span className={styles.accent}>.</span>
            </h1>
            <p className={styles.tagline}>
              <span>90s house edits</span>
              <span className={styles.mixerEmoji} role="img" aria-label="mixer">
                🎛️
              </span>
            </p>
          </div>
        </header>

        <div className={`${styles.trackSectionWrap} reveal`}>
          <div className={styles.subscribeTabRow}>
            <div className={styles.straplineTab}>
              <svg
                className={styles.straplineIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
              <span>fresh remixes every month</span>
              <svg
                className={styles.straplineArrow}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </div>
            <div className={styles.rightTabs}>
              <a
                href="https://payhip.com/CarmeliteMusic"
                target="_blank"
                rel="noopener"
                className={styles.abletonLink}
              >
                <span>get ableton templates</span>
                <span className={styles.mobileNavArrow} aria-hidden="true">
                  ➜
                </span>
              </a>
              <button
                type="button"
                className={styles.subscribeTab}
                onClick={() => setSubscribeOpen(true)}
              >
                <svg
                  className={styles.subscribeIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>subscribe</span>
              </button>
            </div>
          </div>

          <section className={styles.sectionCard} aria-label="Track list">
            <div className={styles.trackList}>
              {tracks.map((track) => (
                <article key={track.id || track.title} className={styles.trackItem}>
                  <h2 className={styles.trackTitle}>{track.title}</h2>
                  <iframe
                    className={styles.soundcloudEmbed}
                    width="100%"
                    height="166"
                    scrolling="no"
                    frameBorder="no"
                    allow="autoplay; encrypted-media"
                    src={getSoundCloudEmbedUrl(track)}
                    title={track.title}
                  />
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <nav className={styles.socialsBar} aria-label="Social media profiles">
        <div className={styles.socialsDock}>
          <span className={styles.socialsLabel}>Socials</span>
          <div className={styles.socialsItems}>
            {socials.map((social) => {
              const icon = SOCIAL_ICONS[social.platform];
              const content = (
                <>
                  {icon && <span className={styles.socialIcon}>{icon}</span>}
                  <span className={styles.socialCount}>{social.followers}</span>
                  <span className={styles.srOnly}>{social.label}</span>
                </>
              );

              return social.url ? (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialItem}
                  aria-label={`${social.label}: ${social.followers} followers`}
                >
                  {content}
                </a>
              ) : (
                <span
                  key={social.platform}
                  className={`${styles.socialItem} ${styles.socialItemStatic}`}
                  aria-label={`${social.label}: ${social.followers} followers`}
                >
                  {content}
                </span>
              );
            })}
          </div>
        </div>
      </nav>

      {subscribeOpen && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscribe-modal-title"
          onClick={() => setSubscribeOpen(false)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSubscribeOpen(false)}
              aria-label="Close subscribe form"
            >
              ✕
            </button>

            <h3 id="subscribe-modal-title" className={styles.modalTitle}>
              Subscribe<span className={styles.accent}>.</span>
            </h3>
            <p className={styles.modalSubtitle}>
              fresh 90s edits/remixes to your inbox - every month.
            </p>

            <KitEmailForm />
          </div>
        </div>
      )}
    </div>
  );
}