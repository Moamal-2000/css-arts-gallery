import s from "./Previewer.module.scss";

const Previewer = ({ art }) => {
  return (
    <section className={s.previewer} aria-label="Artwork preview">
      {art ? (
        <iframe
          key={art.id}
          className={s.embed}
          src={getPreviewUrl(art)}
          title={`${art.title} live preview`}
          loading="eager"
          allow="fullscreen"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      ) : (
        <p className={s.emptyState}>
          Select any artwork below to load its live preview.
        </p>
      )}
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
