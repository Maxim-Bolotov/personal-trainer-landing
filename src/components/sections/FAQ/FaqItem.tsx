import { useId } from 'react';
import styles from './Faq.module.css';

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqItem({ question, answer, isOpen, onToggle }: FaqItemProps) {
  const answerId = useId();
  return (
    <div className={styles.item}>
      <button
        type="button"
        className={styles.question}
        aria-controls={answerId}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span>{question}</span>
        <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} aria-hidden="true">
          &#8595;
        </span>
      </button>

      <div id={answerId} aria-hidden={!isOpen} className={`${styles.answerWrapper} ${isOpen ? styles.answerOpen : ''}`}>
        <p className={styles.answer}>{answer}</p>
      </div>
    </div>
  );
}

export default FaqItem;
