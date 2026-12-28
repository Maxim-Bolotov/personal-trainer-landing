import type { StepProps } from '../helpers';
import FormField from './FormField';
import styles from './Steps.module.css';

// При выборе «Нет ограничений» сохраняем текст в форме, но исключаем его из заявки.
function StepOne({ data, errors, touched, onChange, onBlur }: StepProps<'step1'>) {
  const handleToggleNoHealth = () => {
    onChange('noHealthIssues', !data.noHealthIssues);
  };

  return (
    <div className={styles.step}>
      <FormField label="Имя" htmlFor="booking-name" error={touched.name && errors.name}>
        <input
          id="booking-name"
          type="text"
          className={styles.input}
          placeholder="Как вас зовут"
          autoComplete="name"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          onBlur={() => onBlur('name')}
        />
      </FormField>

      <div className={styles.row}>
        <FormField label="Возраст" htmlFor="booking-age" error={touched.age && errors.age}>
          <input
            id="booking-age"
            type="number"
            inputMode="numeric"
            min="10"
            max="100"
            className={styles.input}
            placeholder="Лет"
            value={data.age}
            onChange={(e) => onChange('age', e.target.value)}
            onBlur={() => onBlur('age')}
          />
        </FormField>

        <FormField label="Вес, кг" htmlFor="booking-weight" error={touched.weight && errors.weight}>
          <input
            id="booking-weight"
            type="number"
            inputMode="decimal"
            min="20"
            max="300"
            step="0.1"
            className={styles.input}
            placeholder="Кг"
            value={data.weight}
            onChange={(e) => onChange('weight', e.target.value)}
            onBlur={() => onBlur('weight')}
          />
        </FormField>

        <FormField label="Рост, см" htmlFor="booking-height" error={touched.height && errors.height}>
          <input
            id="booking-height"
            type="number"
            inputMode="numeric"
            min="100"
            max="250"
            className={styles.input}
            placeholder="См"
            value={data.height}
            onChange={(e) => onChange('height', e.target.value)}
            onBlur={() => onBlur('height')}
          />
        </FormField>
      </div>

      <FormField
        label="Ограничения по здоровью, травмы"
        htmlFor="booking-health"
        error={touched.healthNotes && errors.healthNotes}
      >
        <textarea
          id="booking-health"
          maxLength={800}
          className={styles.textarea}
          rows={3}
          placeholder="Опишите, если есть — или отметьте галочку ниже"
          value={data.healthNotes}
          disabled={data.noHealthIssues}
          onChange={(e) => onChange('healthNotes', e.target.value)}
          onBlur={() => onBlur('healthNotes')}
        />
        <label className={styles.checkboxRow} htmlFor="booking-no-health">
          <input
            id="booking-no-health"
            type="checkbox"
            className={styles.checkbox}
            checked={data.noHealthIssues}
            onChange={handleToggleNoHealth}
            onBlur={() => onBlur('healthNotes')}
          />
          <span className={styles.checkboxLabel}>Нет ограничений и травм</span>
        </label>
      </FormField>
    </div>
  );
}

export default StepOne;
