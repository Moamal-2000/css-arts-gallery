"use client";

import { useState } from "react";
import ArtsSection from "../ArtsSection/ArtsSection";
import Previewer from "../Previewer/Previewer";
import s from "./GalleryLayout.module.scss";

const GalleryLayout = () => {
  const [selectedArt, setSelectedArt] = useState(null);

  return (
    <div className="container">
      <div className={s.galleryLayout}>
        <div className={s.previewColumn}>
          <Previewer art={selectedArt} />
        </div>

        <div className={s.artworksColumn}>
          <ArtsSection onSelectArt={setSelectedArt} />
        </div>
      </div>
    </div>
  );
};
export default GalleryLayout;
