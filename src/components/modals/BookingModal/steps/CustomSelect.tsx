import { useEffect, useRef, useState } from 'react';
import styles from './Steps.module.css';

type SelectOption = { value: string; label: string };

interface CustomSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder: string;
  options: SelectOption[];
}

function CustomSelect({ id, value, onChange, onBlur, placeholder, options }: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const handleMouseDown = (e: MouseEvent) => {
      if (rootRef.current && e.target instanceof Node && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      rootRef.current?.querySelectorAll('[role="option"]')[highlightedIndex]
        ?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, highlightedIndex]);

  const openMenu = () => {
    const currentIndex = options.findIndex((option) => option.value === value);
    setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
    setOpen(true);
  };

  const closeMenu = () => setOpen(false);

  const selectOption = (option: SelectOption) => {
    onChange(option.value);
    closeMenu();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (highlightedIndex >= 0) selectOption(options[highlightedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!rootRef.current || !rootRef.current.contains(e.relatedTarget)) {
      setOpen(false);
      onBlur?.();
    }
  };

  return (
    <div className={styles.customSelect} ref={rootRef} onBlur={handleBlur}>
      <button
        type="button"
        id={id}
        className={`${styles.select} ${styles.selectTrigger}`}
        role="combobox"
        aria-controls={open ? id + '-list' : undefined}
        aria-activedescendant={open ? id + '-' + highlightedIndex : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={selectedOption ? styles.selectValue : styles.selectPlaceholder}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className={styles.selectChevron} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <ul
          className={styles.selectMenu}
          id={id + '-list'}
          role="listbox"
          aria-labelledby={id}
          // Сохраняем фокус на кнопке, иначе blur закроет список до click.
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={id + '-' + index}
              role="option"
              aria-selected={option.value === value}
              className={[
                styles.selectOption,
                index === highlightedIndex ? styles.selectOptionHighlighted : '',
                option.value === value ? styles.selectOptionSelected : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onMouseMove={() => setHighlightedIndex(index)}
              onClick={() => selectOption(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CustomSelect;
