import styles from './Steps.module.css';

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string | false;
  hint?: string;
  children: React.ReactNode;
}

function FormField({ label, htmlFor, error, hint, children }: FormFieldProps) {
  const classes = [styles.field, error ? styles.fieldInvalid : ''].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <label className={styles.label} htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error ? (
        <span className={styles.error} role="alert">
          {error}
        </span>
      ) : (
        hint && <span className={styles.hint}>{hint}</span>
      )}
    </div>
  );
}

export default FormField;
