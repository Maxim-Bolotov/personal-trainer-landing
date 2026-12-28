import { useLayoutEffect, useRef, useState } from 'react';
import Button from '../../ui/Button';
import { useBookingModal } from '../../../hooks/useBookingModal';
import { programs } from '../../../data/programs';
import { sendLeadToTelegram } from '../../../utils/telegram';
import type { StepKey, StepProps, StepErrors } from './helpers';
import { createInitialFormData, createInitialTouched, markAllTouched } from './helpers';
import { validateStepOne, validateStepTwo, validateStepThree } from './validation';
import StepIndicator from './StepIndicator';
import LoadingState from './LoadingState';
import ThanksState from './ThanksState';
import StepOne from './steps/StepOne';
import StepTwo from './steps/StepTwo';
import StepThree from './steps/StepThree';
import styles from './BookingModal.module.css';

function BookingModal() {
  const { isOpen, selectedProgramId, closeModal } = useBookingModal();
  return isOpen ? <BookingForm programId={selectedProgramId} closeModal={closeModal} /> : null;
}

function BookingForm({ programId, closeModal }: { programId: string; closeModal: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stage, setStage] = useState<'step' | 'loading' | 'thanks'>('step');
  const [sendError, setSendError] = useState('');
  const [formData, setFormData] = useState(() => createInitialFormData(programId));
  const [touched, setTouched] = useState(createInitialTouched);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const target = dialog.querySelector<HTMLElement>('[role="alert"]') ?? dialog.querySelector<HTMLElement>('h2, [role="status"]');
    target?.focus();
  }, [step, stage]);

  const stepKey = `step${step}` as const;
  const errors: { [K in StepKey]: StepErrors<K> } = {
    step1: validateStepOne(formData.step1),
    step2: validateStepTwo(formData.step2),
    step3: validateStepThree(formData.step3),
  };
  const step3GeneralError = step === 3 && Object.values(touched.step3).some(Boolean)
    ? errors.step3.general : null;

  function stepProps<K extends StepKey>(key: K): StepProps<K> {
    return {
      data: formData[key],
      errors: errors[key],
      touched: touched[key],
      onChange(field, value) {
        if (sendError) setSendError('');
        setFormData(prev => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
      },
      onBlur(field) {
        setTouched(prev => ({ ...prev, [key]: { ...prev[key], [field]: true } }));
      },
    };
  }

  const goBack = () => {
    setSendError('');
    setStep(step === 3 ? 2 : 1);
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (stage !== 'step') return;
    if (Object.keys(errors[stepKey]).length) {
      setTouched((prev) => ({ ...prev, [stepKey]: markAllTouched(prev[stepKey]) }));
      return;
    }
    if (step < 3) {
      setStep(step === 1 ? 2 : 3);
      return;
    }

    setSendError('');
    setStage('loading');

    const program = programs.find((p) => p.id === formData.step2.programId);
    const lead = {
      ...formData.step1,
      ...formData.step2,
      ...formData.step3,
      programTitle: program ? program.title : formData.step2.programId,
    };

    const result = await sendLeadToTelegram(lead);
    if (!result.ok) {
      setSendError('Отправку не удалось подтвердить. Попробуйте ещё раз или свяжитесь с тренером напрямую.');
    }
    setStage(result.ok ? 'thanks' : 'step');
  };

  const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget && stage !== 'loading') closeModal();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.overlay}
      aria-label="Запись на тренировки"
      onMouseDown={handleOverlayMouseDown}
      onCancel={(event) => {
        event.preventDefault();
        if (stage !== 'loading') closeModal();
      }}
    >
      <div className={styles.modal}>
        {stage !== 'loading' && (
          <button type="button" className={styles.closeButton} aria-label="Закрыть форму" onClick={closeModal}>
            ✕
          </button>
        )}

        {stage === 'step' && (
          <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
            <h2 tabIndex={-1} className={styles.title}>
              Запись на тренировки
            </h2>
            <StepIndicator step={step} />

            {step3GeneralError && (
              <p role="alert" className={styles.generalError}>{step3GeneralError}</p>
            )}
            <div className={styles.body}>
              <div className={styles.bodyScroll}>
                {step === 1 && <StepOne {...stepProps('step1')} />}
                {step === 2 && <StepTwo {...stepProps('step2')} />}
                {step === 3 && <StepThree {...stepProps('step3')} />}
              </div>
            </div>

            {sendError && <p role="alert" className={styles.generalError} tabIndex={-1}>{sendError}</p>}
            <div className={styles.footer}>
              {step > 1 && (
                <Button type="button" variant="outline" size="md" onClick={goBack}>
                  Назад
                </Button>
              )}
              <Button type="submit" variant="primary" size="md">
                {step < 3 ? 'Далее' : 'Отправить'}
              </Button>
            </div>
          </form>
        )}

        {stage === 'loading' && <LoadingState />}
        {stage === 'thanks' && <ThanksState name={formData.step1.name.trim()} onClose={closeModal} />}
      </div>
    </dialog>
  );
}

export default BookingModal;
