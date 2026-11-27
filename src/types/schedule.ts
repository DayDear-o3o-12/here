export type ItemKind = 'lesson' | 'event';

export interface ScheduleItem {
  id: string;
  kind: ItemKind;
  title: string;
  startTime: string; // например, "09:00"
  endTime: string;   // например, "10:30"
  location?: string;
}