import { useProgramCarousel } from "./useProgramCarousel";
import Container from "../../ui/Container";
import SectionTitle from "../../ui/SectionTitle";
import Button from "../../ui/Button";
import { programs } from "../../../data/programs";
import { formatPrice } from "../../../utils/formatPrice";
import { useBookingModal } from "../../../hooks/useBookingModal";
import styles from "./Programs.module.css";

// Прокрутка начинается со средней копии, чтобы можно было сразу листать в обе стороны.
const loopedPrograms = [...programs, ...programs, ...programs];

function Programs() {
  const { openModal } = useBookingModal();
  const { trackRef, handleScroll, scroll } = useProgramCarousel();

  return (
    <section id="programs" className={styles.section}>
      <Container>
        <SectionTitle
          align="center"
          title="Программы тренировок"
          description="Выберите формат сопровождения, который подходит именно вам — от базового старта до полного погружения. Первая консультация — бесплатно."
        />

        <div className={styles.carousel}>
          <button
            type="button"
            className={styles.navButton}
            onClick={() => scroll(-1)}
            aria-label="Предыдущая программа"
          >
            ←
          </button>

          <div className={styles.track} ref={trackRef} onScroll={handleScroll}>
            {loopedPrograms.map((program, loopIndex) => (
              <article
                aria-hidden={loopIndex < programs.length || loopIndex >= programs.length * 2}
                key={`${program.id}-${loopIndex}`}
                className={`${styles.card} ${
                  program.featured ? styles.featured : ""
                }`}
              >
                <h3 className={styles.title}>{program.title}</h3>

                <p className={styles.price}>
                  <span className={program.price === null ? styles.priceRequest : styles.priceValue}>
                    {formatPrice(program.price)}
                  </span>
                </p>
                <p className={styles.pricePeriod}>
                  {program.period}
                </p>

                <p className={styles.description}>{program.description}</p>

                <Button
                  type="button"
                  aria-label={`Выбрать программу: ${program.title}`}
                  tabIndex={loopIndex >= programs.length && loopIndex < 2 * programs.length ? 0 : -1}
                  variant={program.featured ? "primary" : "outline"}
                  size="md"
                  className={styles.cta}
                  onClick={() => openModal(program.id)}
                >
                  Выбрать программу
                </Button>
              </article>
            ))}
          </div>

          <button
            type="button"
            className={styles.navButton}
            onClick={() => scroll(1)}
            aria-label="Следующая программа"
          >
            →
          </button>
        </div>
      </Container>
    </section>
  );
}

export default Programs;
