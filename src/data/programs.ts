export interface Program {
  id: string;
  title: string;
  price: number | null; // В рублях, null — по запросу.
  period: string;
  description: string;
  featured?: boolean;
}

export const programs: Program[] = [
  {
    id: 'single',
    title: 'Разовая тренировка',
    price: 3500,
    period: 'за тренировку',
    description: 'Одна тренировка с тренером — попробовать формат или позаниматься разово.',
  },
  {
    id: 'block-5',
    title: 'Абонемент на 5 занятий',
    price: null,
    period: 'за 5 занятий',
    description: 'Пять персональных тренировок с тренером.',
  },
  {
    id: 'block-10',
    title: 'Блок на 10 тренировок',
    price: 26000,
    period: 'за 10 тренировок',
    description: 'Абонемент на 10 персональных тренировок — в удобном для вас темпе.',
  },
  {
    id: 'split',
    title: 'Сплит-тренировки',
    price: null,
    period: '',
    description: 'Занятия вдвоём под руководством одного тренера.',
  },
  {
    id: 'month-full',
    title: 'Полное сопровождение на месяц',
    price: 30000,
    period: 'в месяц',
    description: '12 тренировок в месяц с полным сопровождением: тренировки, коррекция и помощь по питанию.',
    featured: true,
  },
  {
    id: 'training-plan',
    title: 'План тренировок',
    price: 5000,
    period: 'разово',
    description: 'Индивидуальный план тренировок для самостоятельных занятий, без личного сопровождения.',
  },
  {
    id: 'nutrition-plan',
    title: 'План питания',
    price: 5000,
    period: 'разово',
    description: 'Индивидуальный план питания под ваши цели.',
  },
  {
    id: 'online-full',
    title: 'Полное онлайн-ведение',
    price: 13000,
    period: 'в месяц',
    description: 'Тренировки и сопровождение по видеосвязи — для тех, кто занимается удалённо.',
  },
  {
    id: 'online-vip',
    title: 'VIP онлайн-сопровождение',
    price: 20000,
    period: 'в месяц',
    description: 'Максимальное онлайн-сопровождение: тренировки, питание и постоянная связь с тренером.',
  },
];
