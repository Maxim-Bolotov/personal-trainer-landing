import { useCallback, useMemo, useState } from 'react';
import BookingModalContext from './BookingModalContext';

export function BookingModalProvider({ children }: React.PropsWithChildren) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState('');

  const openModal = useCallback((programId = '') => {
    setSelectedProgramId(programId);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, selectedProgramId, openModal, closeModal }),
    [isOpen, selectedProgramId, openModal, closeModal]
  );

  return <BookingModalContext.Provider value={value}>{children}</BookingModalContext.Provider>;
}
