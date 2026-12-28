export function createInitialFormData(programId = '') {
  return {
    step1: {
      name: '',
      age: '',
      weight: '',
      height: '',
      healthNotes: '',
      noHealthIssues: false,
    },
    step2: {
      programId,
      desiredResult: '',
    },
    step3: {
      phone: '',
      email: '',
      telegram: '',
      max: '',
    },
  };
}

export function createInitialTouched() {
  return {
    step1: { name: false, age: false, weight: false, height: false, healthNotes: false },
    step2: { programId: false, desiredResult: false },
    step3: { phone: false, email: false, telegram: false, max: false },
  };
}

export type BookingData = ReturnType<typeof createInitialFormData>;
type Touched = ReturnType<typeof createInitialTouched>;
export type StepKey = keyof BookingData;
export type StepErrors<K extends StepKey> = Partial<Record<keyof Touched[K] | 'general', string>>;

export interface StepProps<K extends StepKey> {
  data: BookingData[K];
  errors: StepErrors<K>;
  touched: Touched[K];
  onChange: <F extends keyof BookingData[K]>(field: F, value: BookingData[K][F]) => void;
  onBlur: (field: keyof Touched[K]) => void;
}

export type Lead = BookingData['step1'] & BookingData['step2'] & BookingData['step3'] & {
  programTitle: string;
};

export function markAllTouched(fields: Record<string, boolean>) {
  return Object.fromEntries(Object.keys(fields).map(key => [key, true]));
}
