"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./ArtCardFrame.module.scss";

const ArtCardFrame = ({ data, index, onSelectArt, isSelected }) => {
  const { title, image, urlData } = data;

  const [isBelowScreen1200, setIsBelowScreen1200] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    setIsBelowScreen1200(window.innerWidth <= 1200);
  }, []);

  if (isBelowScreen1200)
    return (
      <motion.a
        href={urlData.url}
        className={s.frame}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
      >
        <Image
          src={image}
          alt={title}
          width={455}
          height={273}
          priority={index < 2}
          fetchPriority={index < 2 ? "high" : "low"}
          loading={index < 2 ? "eager" : "lazy"}
        />
      </motion.a>
    );

  return (
    <motion.button
      type="button"
      className={`${s.frame} ${isSelected ? s.isSelected : ""}`}
      aria-label={`Preview ${title}`}
      aria-pressed={isSelected}
      onClick={() => onSelectArt(data)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
    >
      <Image
        src={image}
        alt={title}
        width={455}
        height={273}
        priority={index < 2}
        fetchPriority={index < 2 ? "high" : "low"}
        loading={index < 2 ? "eager" : "lazy"}
      />
    </motion.button>
  );
};

export default ArtCardFrame;
