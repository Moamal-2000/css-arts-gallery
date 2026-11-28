import Svg from "@/components/Shared/Svg";
import { fadeInOnViewMotionProps } from "@/lib/motionConfig";
import { motion } from "motion/react";
import s from "./ArtCardContent.module.scss";

const ArtCardContent = ({ data: { title, description, urlData }, index }) => {
  const isGithubUrl = urlData.type.toLowerCase() === "github";

  return (
    <div className={s.content}>
      <motion.h2
        className={s.title}
        {...fadeInOnViewMotionProps({
          visibilityThreshold: 0,
          initialY: 5,
          delay: index * 0.05 + 0.1,
        })}
      >
        {title}
      </motion.h2>
      <motion.p
        className={s.description}
        {...fadeInOnViewMotionProps({
          visibilityThreshold: 0,
          initialY: 5,
          delay: index * 0.05 + 0.2,
        })}
      >
        {description}
      </motion.p>

      <div className={s.links}>
        <motion.a
          href={urlData.url}
          className={s.link}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.05 + 0.3 }}
        >
          <Svg name={isGithubUrl ? "github" : "codepen"} />
          View on {urlData.type}
        </motion.a>
      </div>
    </div>
  );
};

export default ArtCardContent;
