import { useEffect, useRef, useState } from "react";
import s from "./Previewer.module.scss";

const Previewer = ({ art }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const previewRef = useRef(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === previewRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement === previewRef.current) {
      document.exitFullscreen();
      return;
    }

    previewRef.current?.requestFullscreen();
  }

  if (!art) {
    return (
      <section className={s.previewer} aria-label="Artwork preview">
        <p className={s.emptyState}>
          Select any artwork to load its live preview.
        </p>
      </section>
    );
  }

  return (
    <section className={s.previewer} aria-label="Artwork preview">
      <iframe
        ref={previewRef}
        key={art.id}
        className={s.embed}
        src={getPreviewUrl(art)}
        title={`${art.title} live preview`}
        loading="eager"
        allow="fullscreen"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
      <button
        type="button"
        className={s.fullscreenButton}
        onClick={toggleFullscreen}
        aria-label={
          isFullscreen ? "Exit fullscreen preview" : "Enter fullscreen preview"
        }
        title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      >
        {isFullscreen ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 3v5H3M16 3v5h5M8 21v-5H3m13 5v-5h5" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
          </svg>
        )}
      </button>
    </section>
  );
};

export default Previewer;

function getPreviewUrl({ urlData: { type, url } }) {
  if (type !== "CodePen") {
    return url;
  }

  const embedUrl = new URL(url);
  embedUrl.pathname = embedUrl.pathname.replace(/\/pen\/([^/]+)$/, "/embed/$1");
  embedUrl.searchParams.set("default-tab", "result");
  embedUrl.searchParams.set("editable", "false");

  return embedUrl.toString();
}
