import { createContext } from 'react';

interface BookingModalState {
  isOpen: boolean;
  selectedProgramId: string;
  openModal: (programId?: string) => void;
  closeModal: () => void;
}

const BookingModalContext = createContext<BookingModalState | null>(null);

export default BookingModalContext;
