import { ScheduleItem } from '../types/schedule';

export const TODAY_ITEMS: ScheduleItem[] = [
  {
    id: '1',
    kind: 'lesson',
    title: 'Математический анализ',
    startTime: '09:00',
    endTime: '10:30',
    location: 'Ауд. 304',
  },
  {
    id: '2',
    kind: 'event',
    title: 'Созвон по проекту',
    startTime: '11:00',
    endTime: '12:00',
    location: 'Онлайн',
  },
  {
    id: '3',
    kind: 'lesson',
    title: 'Дискретная математика',
    startTime: '13:00',
    endTime: '14:30',
    location: 'Ауд. 210',
  },
];
