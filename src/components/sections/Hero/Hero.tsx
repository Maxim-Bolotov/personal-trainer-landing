import { useEffect, useRef, useState } from 'react';
import Container from '../../ui/Container';
import Button from '../../ui/Button';
import styles from './Hero.module.css';

const REVEAL_STEP_MS = 220;
const VIDEO_READY_FALLBACK_MS = 1500;

function Hero() {
  // 0 — обложка со спиннером, 1–3 — строки заголовка, 4 — текст и кнопка.
  const [step, setStep] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showPosterOnly = reducedMotion || navigator.connection?.saveData;
    let timers: number[] = [];

    // В Safari на iOS задержка CSS-перехода поверх видео может оставить текст полупрозрачным.
    const reveal = () => {
      if (timers.length) return;
      const steps = reducedMotion ? [4] : [1, 2, 3, 4];
      timers = steps.map((n, index) => window.setTimeout(() => setStep(n), index * REVEAL_STEP_MS));
    };

    if (!showPosterOnly && !video.hasAttribute('src')) video.src = '/videos/hero.mp4';
    const ready = showPosterOnly || video.readyState >= 2 || video.error;
    const fallback = setTimeout(reveal, ready ? 0 : VIDEO_READY_FALLBACK_MS);
    video.addEventListener('loadeddata', reveal);
    video.addEventListener('error', reveal);

    return () => {
      video.removeEventListener('loadeddata', reveal);
      video.removeEventListener('error', reveal);
      clearTimeout(fallback);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.content}>

          <h1 className={styles.title}>
            <span
              className={`${styles.titleLine} ${styles.fromRight} ${step >= 1 ? styles.lineVisible : ''}`}
            >
              Стань сильнее.
            </span>
            <span
              className={`${styles.titleLine} ${styles.fromLeft} ${step >= 2 ? styles.lineVisible : ''}`}
            >
              Выгляди лучше.
            </span>
            <span
              className={`${styles.titleLine} ${styles.fromRight} ${step >= 3 ? styles.lineVisible : ''}`}
            >
              Живи увереннее.
            </span>
          </h1>

          <div className={`${styles.textGroup} ${step >= 4 ? styles.textGroupVisible : ''}`}>
            <p className={styles.text}>
              Персональный тренер в Краснодаре, который поможет тебе стать сильнее, увереннее в себе и в
              отличной форме — благодаря индивидуальным программам тренировок и постоянной
              поддержке на каждом шаге.
            </p>
            <Button as="a" href="#programs" variant="primary" size="lg">
              Начать
            </Button>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <video
            ref={videoRef}
            className={styles.image}
            poster="/images/hero-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Тренировка с персональным тренером"
          />

          {step === 0 && <div className={styles.spinner} aria-hidden="true" />}
        </div>

        <div
          className={`${styles.overlay} ${step >= 1 ? styles.revealed : ''}`}
          aria-hidden="true"
        />
      </Container>
    </section>
  );
}

export default Hero;
