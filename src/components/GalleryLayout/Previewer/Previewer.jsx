import Svg from "@/components/Shared/Svg";
import { useRef } from "react";
import s from "./Previewer.module.scss";

const Previewer = ({ art }) => {
  const previewRef = useRef(null);
  const isCodpen = art?.urlData?.url?.includes("codepen");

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
        className={`${s.fullscreenButton} ${isCodpen ? s.codepen : ""}`}
        onClick={toggleFullscreen}
        aria-label="Enter fullscreen preview"
        title="Enter fullscreen"
      >
        <Svg name="fullscreen" />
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
