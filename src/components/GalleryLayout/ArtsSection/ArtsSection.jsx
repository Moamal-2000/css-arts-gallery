import { CSS_ARTS_DATA } from "@/constants/arts";
import ArtCard from "./ArtCard/ArtCard";
import s from "./ArtsSection.module.scss";

const ArtsSection = ({ onSelectArt }) => {
  return (
    <section className={s.artsSection}>
      {CSS_ARTS_DATA.map((art, index) => (
        <ArtCard
          key={art.id}
          data={art}
          index={index}
          onSelectArt={onSelectArt}
        />
      ))}
    </section>
  );
};

export default ArtsSection;
