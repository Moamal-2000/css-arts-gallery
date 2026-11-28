import { CSS_ARTS_DATA } from "@/constants/arts";
import s from "./Header.module.scss";

const Header = () => {
  return (
    <header className={s.header}>
      <div className={s.wrapper}>
        <div className="container">
          <section className={s.intro}>
            <div className={s.eyebrow}>
              <span className={s.mark} aria-hidden="true" />
              <span>Curated collection</span>
              <div className={s.count}>
                <span className={s.value}>{CSS_ARTS_DATA.length}</span> artworks
              </div>
            </div>

            <h1 className={s.title}>CSS Art Gallery</h1>

            <p className={s.description}>
              Creative artwork made with pure CSS, crafted and curated by{" "}
              <a
                href="https://www.linkedin.com/in/moamal-alaa"
                target="_blank"
                rel="noreferrer"
              >
                Moamal Alaa
                <span aria-hidden="true"> ↗</span>
              </a>
            </p>
          </section>
        </div>
      </div>
    </header>
  );
};

export default Header;
