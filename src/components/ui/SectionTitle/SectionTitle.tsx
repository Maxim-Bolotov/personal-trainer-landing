import styles from "./SectionTitle.module.css";

interface SectionTitleProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

function SectionTitle({ title, description, align = "left", className = "" }: SectionTitleProps) {
  const classes = [styles.wrapper, styles[align], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export default SectionTitle;
