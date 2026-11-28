"use client";

import { useState } from "react";
import ArtsSection from "./ArtsSection/ArtsSection";
import s from "./GalleryLayout.module.scss";
import Previewer from "./Previewer/Previewer";

const GalleryLayout = () => {
  const [selectedArt, setSelectedArt] = useState(null);

  return (
    <div className="container">
      <div className={s.galleryLayout}>
        <div className={s.previewColumn}>
          <Previewer art={selectedArt} />
        </div>

        <ArtsSection onSelectArt={setSelectedArt} />
      </div>
    </div>
  );
};
export default GalleryLayout;
